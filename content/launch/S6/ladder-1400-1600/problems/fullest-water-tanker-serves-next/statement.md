**For every request, find the number of the tanker that serves it, or `0` if it is refused.**

There are `m` tankers, numbered `1` to `m`. Tanker `j` holds `cap[j]` litres and starts full. `n` requests come one after another. For a request of `x` litres:

1. Only tankers **present** at the colony count. Pick the one holding the most water. On a tie, the smaller number.
2. If no tanker is present, or the picked one has less than `x` litres, the request is **refused** and nothing changes. No other tanker is tried.
3. Otherwise it gives `x` litres. If it now has **less than** `r` litres, it leaves to refill.

A tanker that leaves during request `i` is away for requests `i+1` to `i+T`. It is present again, **full**, from request `i+T+1`.

Write `serveRequests(r, T, cap, asks)` (in Python and C: `serve_requests`) that returns these numbers.
