**Write the classes `FixedWindow`, `SlidingLog`, `TokenBucket` and `RateLimiter`**, which decide whether a client's request is let in.

Two interfaces are given. A `Rule` has `newMeter()`: it returns a fresh `Meter` for one client. A `Meter` has `tryTake(now)`: it returns true and counts the request when it is let in, otherwise false. **A refused request is never counted.** Times are whole seconds and never go back.

The three rules:

- `FixedWindow(limit, length)`: time is cut into windows `0 … length-1`, `length … 2*length-1` and so on. Each window lets in at most `limit` requests.
- `SlidingLog(limit, length)`: a request is let in when fewer than `limit` requests were let in at times greater than `now - length`.
- `TokenBucket(size, every)`: a bucket starts full, with `size` tokens. A request takes one token and is refused when there is none. At every time that is a multiple of `every` one token comes back, before the requests of that second, unless the bucket is full.

`RateLimiter(defaultRule)`:

- `allow(client, now)` returns whether the request is let in. A client without a rule of its own follows the default rule. Clients never use up each other's limit, even under the same rule object.
- `setRule(client, rule)` gives the client its own rule. The client starts again with a fresh meter, also when it is the rule it already had.
- `clearRule(client)` takes the client's own rule away and returns true. The client starts fresh under the default rule. Without a rule of its own: returns false, nothing changes.
- `denied(client)` returns how many requests of this client were refused in this limiter so far, under all its rules. An unknown client has `0`.

The program has a fourth rule of its own, `Pause`, and works with two limiters at once.

In Python: `new_meter`, `try_take`, `set_rule`, `clear_rule`.
