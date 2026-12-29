On the evening before polling, an election office rings 3,000 booth officers through a voice call service. "Your script gets blocked after two minutes, every time," says the officer in charge. The service does tell the script to slow down, in the **headers** of each reply, but the script never reads them.

**Write `pause_after(reply)`**: the number of seconds to wait before the next call. `reply` is a dict with `"status"`, `"headers"` and `"got_at"`, the time on our own laptop when the reply came. The laptop's clock may be wrong by minutes.

These headers matter; any of them can be missing, and others may be there too:

- `Retry-After`: wait this many seconds.
- `RateLimit-Remaining`: how many calls are left.
- `RateLimit-Reset`: the time **on the service's clock** at which the count starts anew.
- `Server-Time`: the time on the service's clock when it answered.

Header names come in any mix of small and capital letters. Each of these four values is a text with a whole number, sometimes with spaces around it. Times are in seconds. Take the first rule that fits:

1. `Retry-After` is there, whatever the status: that many seconds.
2. Nothing is left (`RateLimit-Remaining` is `0`, or the status is `429`) and `RateLimit-Reset` is there: the seconds from `Server-Time` to the reset, or from `got_at` when `Server-Time` is missing. If the reset has passed, `0`.
3. The status is `429`: `60` seconds.
4. Otherwise `0`.
