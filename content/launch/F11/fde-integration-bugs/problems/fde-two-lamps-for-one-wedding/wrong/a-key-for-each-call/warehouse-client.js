import { randomUUID } from "node:crypto";
import { patiently } from "./patiently.js";
import { WAREHOUSE_URL } from "./warehouse.js";

export function orderFromWarehouse({ gift, to }) {
  const key = randomUUID();
  return patiently(async () => {
    const answer = await fetch(`${WAREHOUSE_URL}/orders`, {
      method: "POST",
      headers: { "content-type": "application/json", "idempotency-key": key },
      body: JSON.stringify({ gift, to }),
    });
    if (answer.status !== 201) throw new Error(`The warehouse answered ${answer.status}`);
    return (await answer.json()).order;
  });
}
