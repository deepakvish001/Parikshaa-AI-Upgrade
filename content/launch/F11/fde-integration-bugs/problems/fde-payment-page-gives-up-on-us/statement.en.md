> **From: the support of the payment page**
>
> Since 20 December your shop does not answer our events at the first try, nor at the second. Most are taken at the third, and after that we give up. If this goes on, we switch your address off on Monday.
>
> **Added by Firdaus:** But the orders are all paid in our list! And the courier's bill is a joke: two parcels for nearly every gift. They told me they have so much to do before New Year that everything takes a little longer with them.

**Find out why and repair it.** The rules between the three:

- A buyer pays, and the page sends `POST /payments/events` `{"type": "paid", "order": "G-71"}`. It waits **250 ms** for a `200`, and sends three times at most.
- `200` and `{"received": true}` means: the payment is kept. Unknown order: `404`.
- For a paid order we book **one** parcel with the courier, however often the event comes, also twice in the same moment. The courier takes up to 300 ms, and books anew with every call.
- The courier may answer `503`. Then we ask again at once, three asks in all. The event has been taken all the same.
- No paid order is forgotten. What has no parcel yet, because the courier refused or our server was stopped, is tried again whenever our server starts.
- `GET /orders/G-71` shows the order; `parcel` is `null` until the courier has named it.

`outside.js` plays both. `POST /page/pay` `{"order": "G-71"}` lets a buyer pay and tells how the page fared: `{"delivered": true, "tries": 1}`. `GET /courier/parcels` shows the courier's book once the courier is at rest. The server listens on `process.env.PORT`; package: `express`.
