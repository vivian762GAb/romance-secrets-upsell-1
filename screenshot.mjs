import puppeteer from 'puppeteer';
import { readFileSync } from 'fs';
import { resolve } from 'path';

const browser = await puppeteer.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 800, height: 600, deviceScaleFactor: 2 });

const htmlPath = resolve('./screenshot-testimonial.html');
await page.goto(`file://${htmlPath}`, { waitUntil: 'networkidle0' });

// Wait for font and image to load
await new Promise(r => setTimeout(r, 2000));

const el = await page.$('.ck-test');
await el.screenshot({ path: 'testimonial.png' });

await browser.close();
console.log('Done: testimonial.png');
