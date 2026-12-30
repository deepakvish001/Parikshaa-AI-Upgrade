**Write a class `RetryBudget` that decides, for the whole electricity bill app, whether a failed payment call may be sent to the bank again.**

When the bank is ill, every call fails. If every call is then tried again, the bank gets a multiple of its usual load. So retries together may only be a small share of the first calls.

The program makes one `RetryBudget(percent, spare, window)` and calls two methods. `now` is the time in seconds; it never goes back.

- `first(now)` is called when a new payment is sent to the bank for the first time. It returns nothing.
- `may_retry(now)` is called when a payment call has failed. Return `True` if it may be sent again; it is then sent at once. Return `False` to give it up.

**The rule.** Only the last `window` seconds count: an event at time `t` counts at `now` when `now − t < window`. Let

- `calls` be the first calls that count,
- `used` be the retries that count, that is, the times you returned `True`.

The number allowed is `calls` × `percent` / 100, rounded down, or `spare` if that is larger. Return `True` when `used` is below the number allowed, else `False`.

- A retry is not a first call: it never makes the number allowed larger.
- A refused retry was not sent, so it counts nowhere.
- A payment may fail again after a retry and then ask again, by the same rule.
- Lines with the same time happen in the order given.

**In Java, C++ and JavaScript.**

- `may_retry` is `mayRetry`. It returns `true` or `false`.
