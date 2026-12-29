Find the first minute at which all bells, or all but one, ring together.

- There are `n` bells. Bell `i` rings at every minute `x ≥ 0` with `x mod p_i = r_i`.
- A minute works if **at least `n − 1`** bells ring: one may be silent, any one of them.

**Find the earliest such minute `x ≥ 0`, or `-1` if there is none.**

Write the function `firstMinute(p, r)` (in Python and C: `first_minute`).
