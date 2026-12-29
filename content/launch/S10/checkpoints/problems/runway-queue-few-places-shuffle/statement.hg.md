Planes ka order thoda badal kar aakhri take-off jitna ho sake jaldi karo.

- `n` planes queue order me `1` se `n`. Plane `i` minute `r_i` se taiyaar, type `t_i` (`1` se `c`).
- Type `x` ke baad type `y` wala kam se kam `sep[x][y]` minute baad udega. Sirf theek pehle wala matter karta hai.
- Taiyaar hone se pehle nahi ud sakta. Pehla plane taiyaar hote hi.
- Plane `i` **zyada se zyada `a` jagah aage aur `b` peeche**: `p`-th udne par `i - a ≤ p ≤ i + b`.

**Aakhri take-off ka sabse chhota minute batao.** Take-off me time nahi lagta.

Function `lastTakeoff(a, b, sep, ready, type)` likho (Python aur C me: `last_takeoff`) jo ye minute lautaye.
