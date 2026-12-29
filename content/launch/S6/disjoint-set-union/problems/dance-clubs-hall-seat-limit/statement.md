**Print the answer to every merge request, and at the end the number of clubs.**

There are `n` dancers, each in a club of their own at the start. **No club may ever have more than `k` members.** Requests arrive one by one. A request `a b` asks that the clubs of `a` and `b` become one. Answer it at once:

- `same`: `a` and `b` are already in one club. Nothing changes.
- `full`: the joined club would have more than `k` members. The request is refused and both clubs stay as they are.
- `joined`: otherwise. The two clubs become one.

Write `hallRequests(n, k, requests)` (in Python and C: `hall_requests`).
