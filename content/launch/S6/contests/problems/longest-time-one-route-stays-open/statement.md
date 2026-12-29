**Choose one route from spot `1` to spot `n` that works for the largest number of minutes in a row, and give that number.** If no route works even for one minute, give `0`.

- A campus has `n` spots joined by `m` two-way corridors.
- Corridor `i` joins spots `u_i` and `v_i`. It is open from minute `l_i` to minute `r_i`, both included.
- A route is a fixed chain of corridors. It **works** in a minute only if all of its corridors are open in that minute.
- Walking takes no time: only the opening hours matter.

Write `longestStay(n, u, v, l, r)` (in Python and C: `longest_stay`) that returns the number of minutes.
