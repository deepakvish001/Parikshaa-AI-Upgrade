"Where is my mother's report?" To answer, the lab's helpdesk now reads four log books: the booking desk's, the patient list's, the testing machines' and the SMS service's. Nobody can say which lines belong to the same booking.

You write the booking desk's part, so that one ID goes through everything.

**Write `serve(request, desk)`.** `request` has a `path`, its `headers`, and `needs`, the systems to call in order. `desk` gives you:

- `desk.new_id()` makes a fresh ID. Call it only when you need one, and never twice for a request.
- `desk.call(system, headers)` calls a system and returns its status, a number.
- `desk.log(line)` writes one dict to your log.

1. The caller may have sent an ID in the header `X-Request-Id`, whose name can be written in **any mix of small and capital letters**. Use it if it has 8 to 36 characters and each is an English letter, a digit or `-`. Otherwise throw it away and make a new one: a strange ID could write false lines into a log.
2. Log `{"id": …, "event": "in", "path": …}`.
3. For each system in `needs`: call it with the headers `{"X-Request-Id": id}`, then log `{"id": …, "event": "call", "to": system, "status": …}`. After the first status that is not `200`, call no more systems.
4. The final status is `200` if every call gave `200`, otherwise `502`. Log `{"id": …, "event": "out", "status": …}`.
5. Return `{"status": …, "headers": {"X-Request-Id": id}}`, also after a failure: that is the number the patient reads out on the phone.
