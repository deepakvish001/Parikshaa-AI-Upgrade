Book a pickup through a courier's API, and retry with growing waits inside a time budget.

In the evening the courier is often busy, and the shopkeeper is waiting at the counter.

**Write `book_pickup(client, budget, base, cap)`.** `client` is given to you:

- `client.send()` makes one call, which takes time, and returns a dict: `{"status": 201}`, and sometimes `"retry_after"`, the seconds the courier asks you to wait. A `status` of `0` means that the call timed out.
- `client.now()` is the number of seconds since the start.
- `client.sleep(s)` waits `s` seconds.

Rules:

1. Call once. **Try again only** after `0`, `429`, `500`, `502`, `503` or `504`. Every other status is final.
2. Before try number `k + 1` (the first retry has `k = 1`) wait `retry_after` seconds if the last answer has it, even if it is more than `cap`. Otherwise wait `base * 2 ** (k - 1)` seconds, but never more than `cap`.
3. If the wait would end **after** `budget`, stop without waiting. A wait that ends exactly at `budget` is allowed.

**Return the last status.** The program around your function plays the courier and also prints every wait.
