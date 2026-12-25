A weighbridge has `n` pans, numbered `1` to `n`, and `n` rods. Each rod joins two different pans, no two rods join the same pair, and you can go from any pan to any other along rods.

Pan `i` must change its weight by exactly `d[i]` kg. A negative value means it is too heavy. You can only work on rods: for rod `j` choose a whole number `x[j]`. It adds `x[j]` kg to **both** pans of that rod (a negative `x[j]` takes stones away from both). The changes of all rods at a pan add up, and the order does not matter.

The **work** is the sum of `|x[j]|` over all rods.

**Make every pan change by exactly `d[i]` with the least work.** Return the work followed by `x[1], ..., x[n]`. If it cannot be done, return only `-1`. If several answers have the least work, any one is accepted.

Write the function `fixPans(n, d, u, v)` (in Python and C: `fix_pans`).
