A small courier in the hills has an old API without idempotency keys. A tea shop's call timed out, the program booked again, and in the morning two riders came for one parcel. The first booking had been made; only the answer was lost. The courier says: "You can look a booking up by your own reference. But a new booking may take some seconds before our list shows it."

**Write `book_once(client, ref, lag, tries)`.** `client` is given to you:

- `client.book(ref)` books a pickup under your reference and returns `{"status": 201, "booking": "B-1"}` or only a `status`. The courier does **not** notice when you book the same reference twice.
- `client.find(ref)` returns `{"status": 200, "bookings": [{"booking": "B-1", "state": "open"}, ...]}`, all bookings of this reference that its list shows now. It may time out too: then it returns `{"status": 0}` and tells you nothing.
- `client.sleep(s)` waits `s` seconds.

After a status of

- `201` the pickup is booked;
- `0`, `500`, `502` or `504` **nobody knows**. A booking that was made is in the list at most `lag` seconds after the call;
- `429` or `503` it was surely not booked, and you may try again;
- anything else it was not booked and never will be: stop.

Return the number of the open booking, or `None` when there is none in the end. Call `book` at most `tries` times. There must **never** be two open bookings, and no open booking may stay behind that you did not report. A booking with `state` `"cancelled"` is an old one and brings no rider. Before your first call there is no open booking for `ref`.

How long you wait beyond `lag` and how often you call `find` is up to you.
