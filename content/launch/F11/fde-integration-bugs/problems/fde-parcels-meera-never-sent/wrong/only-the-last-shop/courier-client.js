import { COURIER_URL } from "./courier.js";

let kept = {};

async function login({ user, word }) {
  const answer = await fetch(`${COURIER_URL}/login`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ user, word }),
  });
  if (!answer.ok) throw new Error(`The courier does not know ${user}`);
  return (await answer.json()).token;
}

function send(token, method, body) {
  return fetch(`${COURIER_URL}/parcels`, {
    method,
    headers: { "content-type": "application/json", authorization: `Bearer ${token}` },
    body: body && JSON.stringify(body),
  });
}

export async function askCourier(shop, method, body) {
  let mine = kept;
  if (mine.shop !== shop.id) mine = kept = { shop: shop.id, token: await login(shop) };
  let answer = await send(mine.token, method, body);
  if (answer.status === 401) {
    mine = kept = { shop: shop.id, token: await login(shop) };
    answer = await send(mine.token, method, body);
  }
  return { status: answer.status, body: await answer.json() };
}
