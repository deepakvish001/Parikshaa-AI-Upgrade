`n` lumps of clay lie in a row, and lump `i` weighs `w[i]` grams. Repeat this step:

- find two **neighbouring** lumps with the **same** weight. If there are several such pairs, take the **leftmost** one;
- join the two into **one** lump of **double** the weight, in the same place.

Stop when no two neighbours have the same weight. **Print how many lumps are left, and their weights from left to right.**

For example, `2 2 4 3 3 6 1` becomes `4 4 3 3 6 1`, then `8 3 3 6 1`, then `8 6 6 1`, then `8 12 1`. The leftmost rule matters: `3 3 3` becomes `6 3`, not `3 6`.

Write the function `kneadAll(w)` (in Python and C: `knead_all`), which returns the final row. A joined lump can pass `2^31` grams.
