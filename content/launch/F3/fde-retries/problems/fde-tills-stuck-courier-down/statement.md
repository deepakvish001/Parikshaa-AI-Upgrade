A supermarket has twelve tills, and each asks the courier for a delivery price. When the courier is down, every call waits half a minute for nothing, and twelve queues stand still. The shop would rather say at once "price later". So all tills now share one **circuit breaker** in front of the courier: when calls keep failing it stops them for a while, and then tries carefully whether the courier is back.

Its three states have the names of an electric switch, where current flows only through a closed one: **closed** = calls flow, **open** = no call goes out, **half-open** = one trial call goes out.

**Write the class `Breaker(limit, rest)`** with two methods. The program around it calls them in the order in which things happen; `now` is the time in seconds and never goes back.

- `ask(now, call)`: a till wants to make call number `call`. Return `True` to let it out or `False` to refuse it. Every call asks once.
- `result(now, call, status)`: a call that was let out has ended.

A `status` of `0` (timed out) or of `500` and more is a **failure**. Every other status is **good**, also `404` or `429`: the courier is there and answers.

1. **Closed**, the state at the start: every call is let out. After `limit` failures in a row, counted in the order of the results, the breaker opens. A good result sets the count back to 0.
2. **Open**: every call is refused until `rest` seconds have passed since the moment it opened.
3. **Half-open**: from then on (`now` is that moment plus `rest`, or later) the next call that asks is let out as the **trial call**. All others are refused until its result is there. If it is good, the breaker closes and the count starts from 0. If it is a failure, the breaker opens again, for `rest` seconds from that moment.

**Late results.** Calls take time, so a result may come long after its call was let out. Compare that moment with the last time the breaker opened:

- let out **after** it, or the breaker has never opened: the result counts, by the rules above;
- let out **before** it: the result is old news. Ignore it, good or bad, in every state.
