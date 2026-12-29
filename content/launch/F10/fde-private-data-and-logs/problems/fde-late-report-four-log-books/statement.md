Handle a booking request so that one ID goes through every system call and every log line.

A patient asks for a late report. The lab's helpdesk reads four log books, and nobody knows which lines belong to the same booking.

**Write `serve(request, desk)`.** `request` has a `path`, its `headers`, and `needs`, the systems to call in order. `desk` gives you:

- `desk.new_id()`: makes a fresh ID. Call it only when you need one, never twice for a request.
- `desk.call(system, headers)`: calls a system and returns its status, a number.
- `desk.log(line)`: writes one dict to your log.

1. The caller may send an ID in the header `X-Request-Id`, its name in **any mix of small and capital letters**. Use it if it has 8 to 36 characters, each an English letter, a digit or `-`. Otherwise make a new one: a strange ID could write false lines into a log.
2. Log `{"id": …, "event": "in", "path": …}`.
3. For each system in `needs`: call it with the headers `{"X-Request-Id": id}`, then log `{"id": …, "event": "call", "to": system, "status": …}`. After the first status that is not `200`, call no more.
4. The final status is `200` if every call gave `200`, otherwise `502`. Log `{"id": …, "event": "out", "status": …}`.
5. **Return `{"status": …, "headers": {"X-Request-Id": id}}`**, also after a failure.
