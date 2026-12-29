**Find the sum of the yields of all `2^n` lists, modulo 998244353.**

- There are `n` requests for one telescope. Request `i` needs it in every minute from `l_i` to `r_i`, **both ends included**.
- Two requests can both be served only if they share no minute.
- **Any set of the `n` requests may be the confirmed list**, including the empty set, so there are `2^n` lists.
- The *yield* of a list is the largest number of its requests that can all be served.
- Requests are different even if their times are the same.

Write the function `totalOverLists(requests)` (in Python and C: `total_over_lists`), where each request is `(l, r)`.
