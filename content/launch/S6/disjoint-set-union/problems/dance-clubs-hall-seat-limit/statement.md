A college has `n` dancers, each in a club of their own at the start. The one practice hall holds at most `k` dancers, so **no club may ever have more than `k` members**.

Requests to merge arrive one by one. A request `a b` asks that the clubs of `a` and `b` become one. Answer it at once:

- `same`: `a` and `b` are already in one club. Nothing changes.
- `full`: the joined club would have more than `k` members. The request is refused and both clubs stay as they are.
- `joined`: otherwise. The two clubs become one.

**Print the answer to every request, and at the end the number of clubs.**

Write the function `hallRequests(n, k, requests)` (in Python and C: `hall_requests`).
