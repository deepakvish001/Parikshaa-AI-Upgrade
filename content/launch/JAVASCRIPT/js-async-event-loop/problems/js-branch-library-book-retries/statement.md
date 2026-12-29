**Write `async function askWithRetry(ask, tries, limit, gap, clock)`**, which asks a library's main branch for a book, with a time limit and retries. `ask(k)` makes attempt number `k` (from `1`) and returns `{ promise, cancel }`.

- An attempt fails if its `promise` rejects, or has not settled within `limit` after it started. An answer at exactly `limit` is in time.
- When an attempt times out, call its `cancel()` once. Never call it otherwise. A late answer is ignored.
- If it rejects with message `"gone"`, stop at once: asking again will not help.
- Otherwise, after failed attempt `k`, wait `gap * k` and try again, up to `tries` attempts. Do not wait after the last one.
- Resolve with the first answer. If all fails, reject with an `Error` whose message is the last reason: `"late"`, `"busy"` or `"gone"`.
- Use only `clock.setTimeout(f, delay)` and `clock.clearTimeout(id)`, and leave no timer of yours when you finish.

The program around your function runs many requests together and prints a log of each.
