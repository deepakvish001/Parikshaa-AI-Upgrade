Read the headers of a service's reply and find how many seconds to wait before the next call.

An election office rings 3,000 booth officers through a voice call service. The script never reads the **headers** that tell it to slow down, and gets blocked.

**Write `pause_after(reply)`.** `reply` is a dict with `"status"`, `"headers"` and `"got_at"`, the time on our own laptop when the reply came. The laptop's clock may be wrong by minutes.

Any of these headers can be missing, and others may be there too:

- `Retry-After`: wait this many seconds.
- `RateLimit-Remaining`: how many calls are left.
- `RateLimit-Reset`: the time **on the service's clock** at which the count starts anew.
- `Server-Time`: the time on the service's clock when it answered.

Header names come in any mix of small and capital letters. Each value is a text with a whole number, sometimes with spaces around it. Times are in seconds.

**Return the seconds to wait**, by the first rule that fits:

1. `Retry-After` is there, whatever the status: that many seconds.
2. Nothing is left (`RateLimit-Remaining` is `0`, or the status is `429`) and `RateLimit-Reset` is there: the seconds from `Server-Time` to the reset, or from `got_at` when `Server-Time` is missing. If the reset has passed, `0`.
3. The status is `429`: `60`.
4. Otherwise `0`.
