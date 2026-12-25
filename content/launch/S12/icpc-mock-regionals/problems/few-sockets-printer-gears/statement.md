A robot club needs `m` identical gears. It has `n` 3D printers but only `k` power sockets, so **at most `k` printers can be used**. The chosen printers are switched on at minute `0` and run at the same time. A printer cannot be swapped for another one later.

Printer `i` makes one gear in `t_i` minutes. After every `c_i` gears made in a row it must cool down for `r_i` minutes, and then it goes on. A gear counts only when it is finished.

**Find the smallest minute by which `m` gears can be finished.**

Write the function `earliestMinute(printers, k, m)` (in Python and C: `earliest_minute`), where each printer is `(t, c, r)`.
