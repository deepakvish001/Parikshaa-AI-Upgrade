import { markSent, offerToCourier, packedOrders } from "./calls.js";

async function everyPackedOrder() {
  const found = [];
  let page = 1;
  let pages;
  do {
    const list = await packedOrders(page);
    pages = list.pages;
    found.push(...list.orders);
    page += 1;
  } while (page <= pages);
  return found;
}

export async function handOver() {
  const handed = [];
  const left = [];
  const orders = await everyPackedOrder();
  for (const { no, pin } of orders) {
    if (await offerToCourier(no, pin)) handed.push(no);
    else left.push(no);
  }
  await Promise.all(handed.map(markSent));
  return { handed: handed.length, left };
}
