**Count the spells of at most `K` neighbouring matches whose total is at least `L` and at most `R`.**

- There are `n` matches. Match `i` has goal difference `d[i]`: goals scored minus goals conceded.
- A **spell** is a group of neighbouring matches, **at most `K`** matches long. Its total is the sum of `d` over the group.

Write the function `countSpells(d, K, L, R)` (in Python and C: `count_spells`).
