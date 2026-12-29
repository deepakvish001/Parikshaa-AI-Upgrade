**Find out why failed bookings show as "Booked", and repair the server.**

Rafiq pressed **Book the courier** for fourteen gifts, and each time the screen said "Booked". The van took eleven; the courier says it never booked the other three. One of them goes to Leh. Our log has nothing about it.

**The rules**

`POST /orders/G-1041/book` asks the courier for a van, and answers

| The courier | Status | Answer | The order |
|---|---|---|---|
| `201`, a slip | `200` | the order | `"state": "booked"`, `"slip": "VAN-1"` |
| `422`, it does not want this parcel | `422` | `{"error": "No van goes to 194101"}`, the courier's own words | stays `packed`, `slip` is `null` |
| any other answer, or none | `502` | `{"error": "The courier did not answer"}` | the same |

1. An order that was not booked can be booked by a later press.
2. For each booking that fails, the log gets a line with the order's number.
3. An order that is booked already: `200` and the order, and the courier is not asked again.
4. Unknown order: `404` and `{"error": "No such order"}`.
5. `GET /orders` lists all orders.

`courier.js` stands for the courier, and `courier-day.json` says what goes wrong today. The server listens on `process.env.PORT`; package: `express`.
