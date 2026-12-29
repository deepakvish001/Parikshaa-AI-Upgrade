import { markSent, offerToCourier, packedOrders } from "./calls.js";

export async function handOver() {
  const refused = new Set();
  let handed = 0;
  for (;;) {
    const { orders } = await packedOrders(1);
    const fresh = orders.filter(({ no }) => !refused.has(no));
    if (fresh.length === 0) break;
    for (const { no, pin } of fresh) {
      if (await offerToCourier(no, pin)) {
        await markSent(no);
        handed += 1;
      } else {
        refused.add(no);
      }
    }
  }
  return { handed, left: [...refused] };
}
