A gardener has `k` flower beds and wants to spray all of them on a single day. Bed `i` has its own cycle of `m_i` days. It can safely be sprayed on day `d` **only if** `d mod m_i` equals `u_i` or `v_i` (the two may be equal). The cycles need not share any property: two of them may have a common factor.

**Find the earliest day `d ≥ D` on which every bed can be sprayed, or `-1` if there is no such day.**

Write the function `sprayDay(D, m, u, v)` (in Python and C: `spray_day`). There are several independent cases.
