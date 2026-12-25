A strip of honeycomb has `n` cells in one row. Cell `i` holds `a[i]` drops of honey.

The bees empty the strip only in pairs: in one **sip**, two bees at two **neighbouring** cells take one drop each, at the same time. A sip is possible only if both cells still have a drop.

Before the first sip, the keeper may add drops to any cells. He wants a strip that can be emptied completely by sips. **Find the smallest number of drops he has to add.**

Write the function `dropsToAdd(n, a)` (in Python and C: `drops_to_add`) that returns this number.
