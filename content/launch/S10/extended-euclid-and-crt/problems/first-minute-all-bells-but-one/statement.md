A temple has `n` bells. Bell `i` rings at every minute `x ≥ 0` with `x mod p_i = r_i`. A festival can start at a minute when **at least `n − 1`** of the bells ring together: one bell may stay silent, and it can be any one of them.

**Find the earliest such minute `x ≥ 0`, or `-1` if there is none.**

Write the function `firstMinute(p, r)` (in Python and C: `first_minute`).
