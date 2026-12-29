`n` time-locks ki chain ke liye naye minutes `x_1, x_2, ..., x_n` ka sabse kam total kharcha batao.

- Lock `i` abhi minute `t_i` par set hai.
- Har `x_i` whole number hai, negative bhi ho sakta hai.
- Har `i ≥ 2` ke liye gap `a_i ≤ x_i - x_{i-1} ≤ b_i` hona chahiye.
- `t_i` se har minute **pehle** ka kharcha `p_i` rupaye, har minute **baad** ka `q_i` rupaye.

Har gap ko window me rakhne wali setting hamesha hoti hai.

Function `leastCost(t, p, q, a, b)` likho (Python aur C me: `least_cost`). Lists `a` aur `b` me `n - 1` items hain: locks `2, 3, ..., n` ki windows. **Sabse kam total kharcha return karo.**
