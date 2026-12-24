## Problem

**Tie exactly k non-crossing ribbons between different families for the most joy.**

```text
Input     Output
4 2       14
abab
1 2 3 4
```

With families a, b, a, b and ages 1 to 4, ribbons 1-2 and 3-4 give 2 + 12 = 14. The other legal pair of ribbons gives 10, so 14 is the best.

## Understand The Problem

- The table is round, but cutting it between the last and first guest changes nothing about crossing.
- The number of ribbons must be exactly k.
- Some counts cannot be reached at all.

> **Note:** A guest may stay without a ribbon.

## Coming Up With The Solution

### Example 1: the richest ribbon is a mistake

Take ages 9, 1, 8, 7 in table order, four different families and 2 ribbons. The richest possible ribbon joins 9 and 8 for 72. But then 1 and 7 sit on opposite sides of it, so no second ribbon can be tied. With 1-2 and 3-4 the joy is 9 + 56 = 65. With 1-4 and 2-3 it is 63 + 8 = 71, which is the answer.

**Why this example?** It shows that one ribbon decides which others are still legal.

### Brute force

Walk around the table and let each guest stay free, open a ribbon or close the latest one. That is up to 3 to the power n ways, hopeless for 70 guests.

### Optimal

Cut the circle into a line. In a range, the first guest is either free, or tied to a guest `m` of another family. That ribbon separates the guests inside from those after `m`, and they never meet. If the range needs `c` ribbons, one is used, and the other `c − 1` are shared between the two parts in every way. Keep -1 for counts that cannot be made. Count by range length, so parts are ready.

## Writing The Solution

Read the input, call `bestRibbons`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:wedding-table-exact-ribbons-run]]

The time complexity is O(n^3 · k^2) and the extra space is O(n^2 · k).

Common mistake: computing the best for at most k ribbons, which hides the impossible case.

**When an exact count is asked, put the count in the state.**
