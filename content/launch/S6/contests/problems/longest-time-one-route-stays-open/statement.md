A college campus has `n` spots joined by `m` two-way corridors. Your hostel is spot `1` and the night canteen is spot `n`. Corridor `i` joins spots `u_i` and `v_i`. The guard keeps it open from minute `l_i` to minute `r_i`, both minutes included.

You are going to the canteen again and again with friends, and they are bad with directions. So you want to teach them **one route**: a fixed chain of corridors from spot `1` to spot `n`. The route **works** in a minute only if all of its corridors are open in that minute.

**Choose the route that works for the largest number of minutes in a row, and give that number.** If no route works even for one minute, give `0`.

Walking takes no time here: only the opening hours matter.

Write the function `longestStay(n, u, v, l, r)` (in Python and C: `longest_stay`) that returns the number of minutes.
