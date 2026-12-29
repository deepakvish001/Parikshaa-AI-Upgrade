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
  const left = [];
  const orders = await everyPackedOrder();
  for (const { no, pin } of orders) {
    if (await offerToCourier(no, pin)) await markSent(no);
    else left.push(no);
  }
  return { handed: orders.length - left.length, left };
}
