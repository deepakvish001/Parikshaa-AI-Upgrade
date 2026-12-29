Book exactly one pickup through an old API that has no idempotency keys and sometimes does not answer.

A tea shop's call timed out, the program booked again, and two riders came for one parcel. The first booking had been made; only the answer was lost.

**Write `book_once(client, ref, lag, tries)`.** `client` is given to you:

- `client.book(ref)` books a pickup under your reference and returns `{"status": 201, "booking": "B-1"}` or only a `status`. The courier does **not** notice a second booking of the same reference.
- `client.find(ref)` returns `{"status": 200, "bookings": [{"booking": "B-1", "state": "open"}, ...]}`, all bookings of this reference that its list shows now. If it times out, it returns `{"status": 0}` and tells you nothing.
- `client.sleep(s)` waits `s` seconds.

After a `book` with status

- `201` the pickup is booked;
- `0`, `500`, `502` or `504` **nobody knows**. A booking that was made is in the list at most `lag` seconds after the call;
- `429` or `503` it is surely not booked, and you may try again;
- anything else it never will be booked: stop.

Call `book` at most `tries` times. There must **never** be two open bookings, nor an open one that you did not report. A booking with `state` `"cancelled"` is an old one and brings no rider. Before your first call `ref` has no open booking. How long you wait beyond `lag` and how often you call `find` is up to you.

**Return the number of the open booking**, or `None` if there is none in the end.
