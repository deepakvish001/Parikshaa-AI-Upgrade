Let us run insertion sort by hand. A shopkeeper in Indore lines up 7 boxes by weight in kg: `5 8 3 8 6 2 9`. **How many single shifts does insertion sort make?**

For each i from 1 to 6, the key is `a[i]`. Walk `j` left from i - 1 while `a[j] > key`, shifting each such box 1 place right. Then put the key at `j + 1`.

| i | key | boxes shifted | stops at | list after | shifts | total |
|---|---|---|---|---|---|---|
| 1 | 8 | none | 5, not bigger | 5 8 3 8 6 2 9 | 0 | 0 |
| 2 | 3 | 8, 5 | the start | 3 5 8 8 6 2 9 | 2 | 2 |
| 3 | 8 | none | 8, equal | 3 5 8 8 6 2 9 | 0 | 2 |
| 4 | 6 | 8, 8 | 5, not bigger | 3 5 6 8 8 2 9 | 2 | 4 |
| 5 | 2 | 8, 8, 6, 5, 3 | the start | 2 3 5 6 8 8 9 | 5 | 9 |
| 6 | 9 | none | 8, not bigger | 2 3 5 6 8 8 9 | 0 | 9 |

Look at step 3. The key is the second 8, and the box in front of it is the first 8. `8 > 8` is false, so the scan stops at once: the second 8 stays behind the first. That is stability, decided by 1 character in the condition.

Look at step 5. The key 2 is the smallest, so it shifts past all 5 boxes in front of it, and the scan ends because `j` reaches -1. This 1 step does more than half of all the work.

Now count the inversions: 5 is in front of 3 and 2; the first 8 in front of 3, 6 and 2; 3 in front of 2; the second 8 in front of 6 and 2; 6 in front of 2. That is 2 + 3 + 1 + 2 + 1 = 9, the same as the total shifts.

In the player, the bright cell is where the key landed, the outlined cell is the box that stopped the scan, and the ticked cells are the sorted part. Before you press play, cover the last 4 columns and fill them in yourself.
