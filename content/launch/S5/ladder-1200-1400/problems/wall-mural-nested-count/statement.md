For Republic Day, the students of a school in Pune paint murals on the long white compound wall. The wall is marked in metres from `0` to `10^6`. Each of the `n` classes was given one stretch of the wall: mural `i` covers the wall **from metre `l[i]` to metre `r[i]`**. Murals may overlap, because the classes paint on paper sheets that are pinned side by side later.

Kulkarni ma'am, the art teacher, wants to know which murals are big enough to hold the others. Mural `j` lies **inside** mural `i` when `l[i] ≤ l[j]` and `r[j] ≤ r[i]`. Sharing an end is allowed: a mural from `2` to `4` lies inside a mural from `2` to `6`.

**For every mural, print how many other murals lie inside it.**

No two murals have the same pair `l r`. A mural is never counted inside itself, so a mural with nothing inside gets `0`.

Write the function `countInside(l, r)` (in Python and C: `count_inside`) that returns the count for every mural, in input order. There can be `5 · 10^4` murals, so checking every pair is too slow.
