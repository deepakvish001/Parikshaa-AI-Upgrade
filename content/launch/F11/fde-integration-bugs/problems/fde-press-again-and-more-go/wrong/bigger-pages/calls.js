import { COURIER_URL, SHOP_URL } from "./outside.js";

async function call(url, method = "GET", body) {
  const answer = await fetch(url, {
    method,
    headers: { "content-type": "application/json" },
    body: body && JSON.stringify(body),
  });
  if (answer.status >= 500) throw new Error(`${method} ${url} answered ${answer.status}`);
  return { ok: answer.ok, body: await answer.json() };
}

export async function packedOrders(page) {
  const { body } = await call(`${SHOP_URL}/orders?state=packed&page=${page}&size=10`);
  return body;
}

export async function markSent(no) {
  await call(`${SHOP_URL}/orders/${no}`, "PATCH", { state: "sent" });
}

export async function offerToCourier(no, pin) {
  const { ok } = await call(`${COURIER_URL}/parcels`, "POST", { no, pin });
  return ok;
}
