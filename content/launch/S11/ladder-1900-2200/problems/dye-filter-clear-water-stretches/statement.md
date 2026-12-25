Salma runs a dye workshop. Water flows through one long channel with a filter for every dye. Dye `c` stays in the water until `m_c` drops of it have been added. On the `m_c`-th drop the filter catches all of them, so the water is free of dye `c` again and its count starts from zero.

Her notebook lists `n` drops in the order they were added. She picks a stretch of the list, from drop `l` to drop `r`, and imagines pouring only those drops into clean water. The stretch is **clear** if the water has no dye at all after the last drop.

**Count the clear stretches.** A stretch has at least one drop, and two stretches are different if `l` or `r` differs.

Write the function `clearStretches(m, drops)` (in Python and C: `clear_stretches`) that returns the count.
