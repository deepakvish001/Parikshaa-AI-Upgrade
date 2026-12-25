Ek bank vault me `n` time-locks ek chain me hain. Lock `i` abhi minute `t_i` par khulne ke liye set hai. Bank ko naye khulne ke minutes `x_1, x_2, ..., x_n` chahiye. Har `x_i` whole number hai, aur negative bhi ho sakta hai.

Safety ke liye do padosi locks ka gap ek window me rehna chahiye: har `i ≥ 2` ke liye `a_i ≤ x_i - x_{i-1} ≤ b_i`.

Lock badalne ka kharcha hai. `t_i` se har minute **pehle** ka kharcha `p_i` rupaye hai. `t_i` se har minute **baad** ka kharcha `q_i` rupaye hai.

**Aisi nayi setting ka sabse kam total kharcha batao jisme har gap apni window me ho.** Aisi setting hamesha hoti hai.

Function `leastCost(t, p, q, a, b)` likho (Python aur C me: `least_cost`). Lists `a` aur `b` me `n - 1` items hain: locks `2, 3, ..., n` ki windows.
