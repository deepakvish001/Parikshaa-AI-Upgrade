**The idea.** Walk along the list and compare each pair of neighbours. If the left one is bigger, swap them. After 1 pass, the largest item has "bubbled" to the last place: every time it met a smaller neighbour, it moved 1 step right. After pass 2, the 2 largest are at the end, and so on. So pass i (from 0) needs to look only at places 0 to n - 1 - i.

**By hand.** Sort `7 3 9 2 6`:

| pass | swaps made | list after |
|---|---|---|
| 1 | 7↔3, 9↔2, 9↔6 | 3 7 2 6 9 |
| 2 | 7↔2, 7↔6 | 3 2 6 7 9 |
| 3 | 3↔2 | 2 3 6 7 9 |
| 4 | none | 2 3 6 7 9 |

The comparisons are 4 + 3 + 2 + 1 = 10, and there are 6 swaps.

**Early stop.** If a whole pass makes no swap, every neighbour pair is in order, so the list is sorted and you can stop. Keep a flag `swapped`, set it to false at the start of each pass, and break when it stays false. On a sorted list, bubble sort now does 1 pass with n - 1 comparisons: O(n). Without the flag it always does all n(n - 1)/2.

**Swaps are inversions.** An **inversion** is a pair of places i < j with a[i] > a[j]. `7 3 9 2 6` has 6: (7,3), (7,2), (7,6), (3,2), (9,2), (9,6). Swapping 2 neighbours that are out of order fixes exactly 1 inversion and creates none. So bubble sort makes **exactly as many swaps as there are inversions**, and the most is n(n - 1)/2, for a list in reverse order.

**Rabbits and turtles.** A big item near the front moves to the end in 1 pass: a rabbit. A small item near the end moves only 1 step left per pass: a turtle. So `2 3 4 5 6 1`, which looks almost sorted, needs all 5 passes. Early stop helps only when the last disorder is gone early.

**Worked example 2.** Coaches stand in a yard at Howrah, and the shunting engine can only swap 2 neighbours. The program runs bubble sort with early stop on 3 lines of 6 coaches: sorted, a rabbit `6 1 2 3 4 5` and a turtle `2 3 4 5 6 1`. It prints the list after each pass, then the passes, comparisons and swaps. The sorted line takes 1 pass and 5 comparisons. The rabbit takes 2 passes. The turtle takes 5 passes and 15 comparisons, the same as the worst case, though it has only 5 inversions.
