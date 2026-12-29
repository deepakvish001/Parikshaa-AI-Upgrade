import { markSent, offerToCourier, packedOrders } from "./calls.js";

export async function handOver() {
  const handed = [];
  const left = [];
  let page = 1;
  let pages;
  do {
    const list = await packedOrders(page);
    pages = list.pages;
    for (const { no, pin } of list.orders) {
      if (await offerToCourier(no, pin)) {
        await markSent(no);
        handed.push(no);
      } else {
        left.push(no);
      }
    }
    page += 1;
  } while (page <= pages);
  return { handed: handed.length, left };
}
