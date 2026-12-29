> **From: Rafiq, packing table**
>
> On Tuesday I pressed **Book the courier** for fourteen gifts. Fourteen times the screen went green: "Booked". The van took eleven. The driver said the other three are not on his list, and showed me the list!
>
> I called the courier. They say they never booked those three. One of them goes to Leh.
>
> I asked your office to look into the log. There is nothing in it, they say. A quiet day.

**Find out why and repair it.** This is how the page and the server should talk:

`POST /orders/G-1041/book` asks the courier for a van, and answers

| The courier | Status | Answer | The order |
|---|---|---|---|
| `201`, a slip | `200` | the order | `"state": "booked"`, `"slip": "VAN-1"` |
| `422`, it does not want this parcel | `422` | `{"error": "No van goes to 194101"}`, the courier's own words | stays `packed`, `slip` is `null` |
| any other answer, or none | `502` | `{"error": "The courier did not answer"}` | the same |

- An order that was not booked can be booked by a later press.
- For each booking that fails, the log gets a line with the order's number.
- An order that is booked already: `200` and the order, and the courier is not asked again.
- Unknown order: `404` and `{"error": "No such order"}`.
- `GET /orders` lists all orders.

`courier.js` stands for the courier, and `courier-day.json` says what goes wrong today. The server listens on `process.env.PORT`; package: `express`.
