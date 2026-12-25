Fog is coming down on the airfield at night. There are `n` lamp posts. Post `i` has a power balance `b[i]`: a positive value means its battery has power to spare, a negative value means its lamp needs more than its battery holds.

There are `m` cables. Cable `j` joins posts `u` and `v` and has a rating `w`. The control tower sets one level `x`, and **every** cable with `w ≤ x` is switched on. Posts joined by switched-on cables, directly or through other posts, form a **group** and share their power. A group is **lit** if the sum of its balances is `0` or more.

Note that a higher level can add posts that need power, so a lit group may stop being lit.

You get `q` separate questions `a c`. **For each, find the smallest level `x ≥ 0` at which posts `a` and `c` are in the same group and that group is lit, or `-1` if there is no such level.**

Write the function `firstLevels(b, cables, asks)` (in Python and C: `first_levels`) that returns the `q` answers in order.
