A colony office has `m` water tankers, numbered `1` to `m`. Tanker `j` holds `cap[j]` litres and starts full. `n` houses ask for water one after another.

For a request of `x` litres:

1. Only the tankers **present** at the colony count. Pick the one holding the most water. If two hold the same, pick the smaller number.
2. If there is no tanker present, or the picked one has less than `x` litres, the request is **refused** and nothing changes. No other tanker is tried.
3. Otherwise it gives `x` litres. If it now has **less than** `r` litres, it leaves to refill.

A tanker that leaves during request `i` is away for requests `i+1` to `i+T`. It is present again, **full**, from request `i+T+1`.

**For every request, find the number of the tanker that serves it, or `0` if it is refused.**

Write the function `serveRequests(r, T, cap, asks)` (in Python and C: `serve_requests`) that returns these numbers.
