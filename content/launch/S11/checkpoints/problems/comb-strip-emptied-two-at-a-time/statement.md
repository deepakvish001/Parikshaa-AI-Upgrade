Find the smallest number of honey drops to add so that a strip of cells can be emptied completely.

- The strip has `n` cells in one row. Cell `i` holds `a[i]` drops.
- In one **sip**, two bees at two **neighbouring** cells take one drop each, at the same time.
- A sip is possible only if both cells still have a drop.

Before the first sip you may add drops to any cells.

Write the function `dropsToAdd(n, a)` (in Python and C: `drops_to_add`). **Return the smallest number of drops to add.**
