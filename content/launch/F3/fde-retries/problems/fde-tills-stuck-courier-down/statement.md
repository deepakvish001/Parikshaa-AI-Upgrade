Build a circuit breaker: it stops calls to a courier that is down, and later tries with one call whether it is back.

A supermarket's tills ask the courier for delivery prices. When it is down, every call waits half a minute for nothing, and the queues stand still.

**Write the class `Breaker(limit, rest)`.** The program calls its two methods in the order in which things happen; `now` is the time in seconds and never goes back.

- `ask(now, call)`: a till wants to make call number `call`. **Return `True` to let it out or `False` to refuse it.** Every call asks once.
- `result(now, call, status)`: a call that was let out has ended.

A `status` of `0` (timed out) or of `500` and more is a **failure**. Every other status is **good**, also `404` or `429`.

1. **Closed**, the state at the start: every call is let out. After `limit` failures in a row, counted in the order of the results, the breaker opens. A good result sets the count back to 0.
2. **Open**: every call is refused until `rest` seconds have passed since the moment it opened.
3. **Half-open**: from then on (`now` is that moment plus `rest`, or later) the next call that asks is let out as the **trial call**. All others are refused until its result is there. If it is good, the breaker closes and the count starts from 0. If it is a failure, the breaker opens again, for `rest` seconds from that moment.

**Late results.** A result may come long after its call was let out. If the call was let out

- **after** the breaker last opened, or the breaker has never opened, the result counts, by the rules above;
- **before** the breaker last opened, ignore the result, good or bad, in every state.
