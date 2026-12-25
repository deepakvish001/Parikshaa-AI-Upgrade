The auction is over and a team of traders has `n` lots to weigh on **one scale**, one lot after another, starting at minute `0`. They may choose the order. Lot `i` needs `t[i]` minutes, and its truck is due to leave at minute `d[i]`.

The team can hire helpers. For lot `i`, every minute saved costs `c[i]` rupees, and at most `s[i]` minutes can be saved on it. You may buy any whole number of minutes from `0` to `s[i]` for each lot. The total spent must not be more than `B` rupees.

A lot that finishes at minute `f` is `max(0, f - d[i])` minutes late. **Find the smallest possible value of the largest lateness among all lots.**

Write the function `leastLate(budget, t, d, s, c)` (in Python and C: `least_late`) that returns this number.
