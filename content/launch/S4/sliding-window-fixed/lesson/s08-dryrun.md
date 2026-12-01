Let us run the frequency window by hand. Nisha's sweet counter in Indore has 8 trays: `LJLBPBBJ` (laddoo, jalebi, barfi, peda). A gift box takes 4 trays side by side. How many kinds of sweet does each box get?

| i | in | out | counts after (L J B P) | kinds | printed |
|---|---|---|---|---|---|
| 0 | L | - | 1 0 0 0 | 1 | |
| 1 | J | - | 1 1 0 0 | 2 | |
| 2 | L | - | 2 1 0 0 | 2 | |
| 3 | B | - | 2 1 1 0 | 3 | trays 1-4: 3 kinds |
| 4 | P | L | 1 1 1 1 | 4 | trays 2-5: 4 kinds |
| 5 | B | J | 1 0 2 1 | 3 | trays 3-6: 3 kinds |
| 6 | B | L | 0 0 3 1 | 2 | trays 4-7: 2 kinds |
| 7 | J | B | 0 1 2 1 | 3 | trays 5-8: 3 kinds |

Steps 0 to 3 build the first window. The first line prints at i = 3, when `i >= k - 1`.

Watch step 4. An L leaves, but its count goes from 2 to 1, so `kinds` does not drop. The peda is new, so `kinds` rises to 4. At step 5, the J leaves and its count reaches 0, so `kinds` drops, while the 2nd barfi adds nothing. At step 6 the last L leaves: 2 kinds.

In the player, the faded trays are outside the window, and the bright one has just come in. Before you press play, cover the "kinds" column and fill it in yourself.
