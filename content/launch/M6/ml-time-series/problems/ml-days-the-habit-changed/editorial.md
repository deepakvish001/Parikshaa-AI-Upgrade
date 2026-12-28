## Problem

**Cut the days into habits so that the scatter inside the habits plus the price of the cuts is smallest.**

```text
Input         Output
2             0 3
6 10 1        10.6666667
2 2 2 8 8 9   0
6 10 4        60.8333333
2 2 2 8 8 9
```

One cut for 10 takes the scatter from 60.83 down to 2/3, so the total is 10.67. In case 2 the rule of 4 days leaves only one habit.

## Understand The Problem

- A cut is worth it only when it lowers the scatter by more than `price`.
- `stay` protects against one odd day that would become a habit of its own.
- The answer is exact, not a good guess.

> **Note:** A price of about the usual scatter of one day cuts far too often. In practice people try several prices and look at how the number of cuts falls.

## Coming Up With The Solution

### Example 1: six days with a short wave

Pages 1, 1, 7, 7, 1, 1 with price 30 and stay 1. No cut: the mean is 3 and the total 4 times 4 plus 2 times 16 = 48. One cut after day 1 leaves 1, 1 and 7, 7, 1, 1 with scatter 36, so 66. Two cuts leave no scatter and cost 60. The answer is one habit with 48. With price 20 the two cuts cost 40 and win, but one cut costs 56 and loses to 48.

**Why this example?** With price 20 every single cut looks bad, yet two cuts together are best.

### Brute force

Try all sets of cuts. Six days have 32 of them, but 10,000 days have more than anyone can count.

### Optimal

Fix the last habit. The days before it must be cut in their own best way, so `best[e]` needs only earlier values of `best`. The scatter of a piece is its sum of squares minus its squared sum divided by its length, and running sums give both for all starts at once. That makes `n` array operations. The stored starts give the plan from the end to the front.

## Writing The Solution

Read the input, call `habit_starts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2) and the extra space is O(n).

Common mistake: Cutting at the best single place and then going on inside the halves. It never sees two cuts that pay only together.

**Ask where the last piece starts, and let the earlier answers do the rest.**
