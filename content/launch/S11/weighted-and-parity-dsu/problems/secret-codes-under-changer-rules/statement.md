Each of `n` coins has a **code** from `0` to `p - 1`, where `p` is a prime. There are `q` lines:

- `1 a b r s` is a rule: the code of coin `b` equals `(r · x + s) mod p`, where `x` is the code of coin `a`.
- `2 a` asks for the code of coin `a`.

A rule is **refused** if no choice of codes can obey it together with all rules accepted before it; every other rule is accepted. `a` and `b` may be the same coin.

**For every rule print `1` if accepted and `0` if refused. For every question print the code of the coin if the accepted rules force one value, else `-1`. At the end print the number of ways to choose all `n` codes so that every accepted rule holds, modulo `1000000007`.**

Write the function `coinCodes(n, p, notes)` (in Python and C: `coin_codes`) that returns all these numbers in order.
