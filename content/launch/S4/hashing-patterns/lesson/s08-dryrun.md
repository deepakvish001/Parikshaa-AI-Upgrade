Let us run the pair count by hand. A sweet shop in Agra packs 2 boxes into 1 gift bag, and the bag must weigh exactly T = 10, in units of 100 g. The boxes weigh `4 6 5 1 5 9 5`. **How many pairs i < j make exactly 10?**

Each row is 1 step: look for `need = 10 - x` first, then add x.

| i | x | need | found | pairs | map after the step |
|---|---|---|---|---|---|
| 0 | 4 | 6 | 0 | 0 | 4:1 |
| 1 | 6 | 4 | 1 | 1 | 4:1 6:1 |
| 2 | 5 | 5 | 0 | 1 | 4:1 6:1 5:1 |
| 3 | 1 | 9 | 0 | 1 | 4:1 6:1 5:1 1:1 |
| 4 | 5 | 5 | 1 | 2 | 4:1 6:1 5:2 1:1 |
| 5 | 9 | 1 | 1 | 3 | 4:1 6:1 5:2 1:1 9:1 |
| 6 | 5 | 5 | 2 | 5 | 4:1 6:1 5:3 1:1 9:1 |

Step 2 is the key moment. x = 5 needs another 5, and the map has none yet, because this box is added only after the lookup. Adding first would have found the box itself and counted a fake pair.

At step 6, the third 5 finds 2 earlier 5s at once: the pairs (2, 6) and (4, 6). The 5 pairs are (0, 1), (2, 4), (3, 5), (2, 6) and (4, 6). Each one was counted at its right end, once.

The brute force would check all 21 pairs. The map needed 7 lookups. For n = 2·10^5, that is the gap between 2·10^10 checks and 2·10^5 lookups.

In the player, the map layer shows each weight and its count after the step. Before you press play, cover the found and pairs columns and fill them in yourself.
