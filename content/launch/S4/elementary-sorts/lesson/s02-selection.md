**The idea.** Look at the whole list, find the smallest item, and swap it into place 0. Now place 0 is final. Look at places 1 to n - 1, find the smallest, swap it into place 1. Keep going. After pass i, places 0 to i hold the i + 1 smallest items in order, and they never move again.

**By hand.** Sort `29 10 14 37 13`:

| pass | look at | smallest | swap | list after |
|---|---|---|---|---|
| 1 | places 0 to 4 | 10 at 1 | 0 and 1 | 10 29 14 37 13 |
| 2 | places 1 to 4 | 13 at 4 | 1 and 4 | 10 13 14 37 29 |
| 3 | places 2 to 4 | 14 at 2 | none | 10 13 14 37 29 |
| 4 | places 3 to 4 | 29 at 4 | 3 and 4 | 10 13 14 29 37 |

There are n - 1 = 4 passes. The last item needs no pass: when 4 items are in place, the 5th is too.

**Counting.** Pass 1 compares 4 times, pass 2 3 times, and so on: 4 + 3 + 2 + 1 = 10. In general it is (n - 1) + (n - 2) + … + 1 = n(n - 1)/2 comparisons, **whatever the input is**. A list that is already sorted costs the same. That is why selection sort is O(n²) in the best case too.

Swaps are the good part: at most 1 per pass, so at most n - 1 in total. Here only 3. When moving an item is costly, like a heavy box or a write to slow memory, few swaps matter.

**The code.** 2 loops. The outer `i` is the place being filled. The inner `j` scans the rest and remembers the index `m` of the smallest. After the scan, swap `a[i]` and `a[m]`. Use `<`, not `<=`, so that among equal items the first one wins. Skipping the swap when `m == i` is optional; it changes nothing but the swap count.

**Worked example 1.** A cricket coach in Ranchi ranks 6 batters by runs, **highest first**. That is the same sort turned around: each pass picks the **maximum** of the rest. The program prints each pass, then the comparisons and swaps. It runs 2 times: on a mixed list, and on a list that is already highest first. Both make 15 comparisons, since 6 · 5 / 2 = 15. The mixed list needs 3 swaps and the sorted one needs 0, but the scan work is the same.
