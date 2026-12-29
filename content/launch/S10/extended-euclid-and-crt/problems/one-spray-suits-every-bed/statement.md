Find the first day from `D` on which every flower bed can be sprayed.

- There are `k` beds. Bed `i` has a cycle of `m_i` days.
- It can be sprayed on day `d` **only if** `d mod m_i` equals `u_i` or `v_i` (the two may be equal).
- The cycles need not share any property; two may have a common factor.

**Find the earliest day `d ≥ D` on which every bed can be sprayed, or `-1` if there is none.**

Write the function `sprayDay(D, m, u, v)` (in Python and C: `spray_day`). There are several independent cases.
