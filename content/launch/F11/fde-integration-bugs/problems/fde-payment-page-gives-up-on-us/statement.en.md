**Find out why the payment page gets no answer in time and why gifts get two parcels, and repair the server.**

The payment page says that most of its events are taken only at the third try, and will soon switch our address off. In our list all these orders are paid. The courier, slow before New Year, bills two parcels for nearly every gift.

**The rules between the three**

1. A buyer pays, and the page sends `POST /payments/events` `{"type": "paid", "order": "G-71"}`. It waits **250 ms** for a `200`, and sends three times at most.
2. `200` and `{"received": true}` means: the payment is kept. Unknown order: `404`.
3. A paid order gets **one** parcel, however often the event comes, also twice in the same moment. The courier takes up to 300 ms, and books anew with every call.
4. The courier may answer `503`. Then we ask again at once, three asks in all. The event counts as taken all the same.
5. No paid order is forgotten. If it has no parcel yet, because the courier refused or our server was stopped, we try again whenever our server starts.
6. `GET /orders/G-71` shows the order; `parcel` is `null` until the courier has named it.

`outside.js` plays both. `POST /page/pay` `{"order": "G-71"}` lets a buyer pay and tells how the page fared: `{"delivered": true, "tries": 1}`. `GET /courier/parcels` shows the courier's book once the courier is at rest. The server listens on `process.env.PORT`; package: `express`.
