Count the minutes in a range at which exactly `t` of `k` bells ring.

- Bell `i` rings at every minute `x` with `x mod p_i = r_i`.
- The cycles may have common factors, so some bells never ring together.

**Count the minutes from `L` to `R` (both included) at which exactly `t` of the `k` bells ring.**

Write the function `exactMinutes(t, L, R, p, r)` (in Python and C: `exact_minutes`). There are several independent cases.
