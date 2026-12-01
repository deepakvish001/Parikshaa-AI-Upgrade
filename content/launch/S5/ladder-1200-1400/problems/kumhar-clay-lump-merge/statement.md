Ramesh is a potter in Khurja. Before Diwali he prepares clay for diyas. On his long wooden plank lie `n` lumps of clay in a row, from left to right, and lump `i` weighs `w[i]` grams.

Ramesh likes lumps of different weights side by side. So he repeats one step:

- Look for two **neighbouring** lumps with the **same** weight. If there are several such pairs, take the **leftmost** one: the pair whose left lump is closest to the left end of the plank.
- Knead the two lumps into **one** lump of **double** the weight. The new lump stays in the same place in the row.

He stops when no two neighbouring lumps have the same weight.

For example, the row `2 2 4 3 3 6 1` becomes `4 4 3 3 6 1`, then `8 3 3 6 1`, then `8 6 6 1`, and then `8 12 1`. No two neighbours are equal now, so he stops.

The leftmost rule matters: `3 3 3` becomes `6 3`, not `3 6`.

**Print how many lumps are left, and their weights from left to right.**

Write the function `kneadAll(w)`, which returns the final row. In Python and C the name is `knead_all`. Weights grow when lumps are kneaded: a kneaded lump can pass `2^31` grams.
