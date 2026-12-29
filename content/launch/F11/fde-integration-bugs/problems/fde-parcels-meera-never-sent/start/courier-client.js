import { COURIER_URL } from "./courier.js";

let token;

async function login({ user, word }) {
  const answer = await fetch(`${COURIER_URL}/login`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ user, word }),
  });
  if (!answer.ok) throw new Error(`The courier does not know ${user}`);
  return (await answer.json()).token;
}

function send(method, body) {
  return fetch(`${COURIER_URL}/parcels`, {
    method,
    headers: { "content-type": "application/json", authorization: `Bearer ${token}` },
    body: body && JSON.stringify(body),
  });
}

export async function askCourier(shop, method, body) {
  token ??= await login(shop);
  let answer = await send(method, body);
  if (answer.status === 401) {
    token = await login(shop);
    answer = await send(method, body);
  }
  return { status: answer.status, body: await answer.json() };
}
