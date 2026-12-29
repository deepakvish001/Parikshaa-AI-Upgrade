A list of `n` dye drops is given in the order they were added. **Count the stretches of the list that are clear:** poured alone into clean water, they leave no dye at all after the last drop.

- Water flows through a channel with a filter for every dye.
- Dye `c` stays in the water until `m_c` drops of it have been added. On the `m_c`-th drop the filter catches all of them, so the water is free of dye `c` again and its count starts from zero.
- A stretch is the drops from drop `l` to drop `r`. It has at least one drop.
- Two stretches are different if `l` or `r` differs.

Write the function `clearStretches(m, drops)` (in Python and C: `clear_stretches`) that returns the count.
