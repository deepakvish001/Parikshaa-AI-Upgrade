An old mint stamped a secret **code** on each of its `n` coins, a number from `0` to `p - 1`, where `p` is a prime. The codes have worn off. A museum now finds `q` lines in the notes of the mint's money changer:

- `1 a b r s` is a rule: the code of coin `b` equals `(r · x + s) mod p`, where `x` is the code of coin `a`.
- `2 a` asks for the code of coin `a`.

Some rules were copied wrongly. A rule is **refused** if no choice of codes can obey it together with all the rules accepted before it. Every other rule is accepted. The coins `a` and `b` of a rule may be the same coin.

**For every rule print `1` if it is accepted and `0` if it is refused. For every question print the code of the coin if the accepted rules force one value, else `-1`. At the end print the number of ways to choose all `n` codes so that every accepted rule holds, modulo `1000000007`.**

Write the function `coinCodes(n, p, notes)` (in Python and C: `coin_codes`) that returns all these numbers in order.
