## Problem

**For each range of days, count the pairs whose first day is a lightest one and whose last day is a heaviest one.**

```text
Input       Output
5 3         8
2 1 3 2 4   4
1 5         1
1 3
4 4
```

In 2 1 3 2 4 the pairs of different days that work are (2,3), (2,5) and (4,5). With the 5 single days this gives 8.

## Understand The Problem

- `(i, j)` needs every weight between to be at least `w_i` and at most `w_j`.
- A question counts only pairs fully inside `l..r`.
- A single day always counts.

> **Note:** Ties are allowed at both ends, so one side of each stack removes equal values and the other keeps them.

## Coming Up With The Solution

### Example 1: a dip in the middle

Take weights 3, 1, 2, 3. End day 1 counts itself. End day 2 counts only day 2, because day 1 is heavier. End day 3 counts days 2 and 3. End day 4 is as heavy as day 1, so no day is strictly heavier before it, and the starts left are 2, 3 and 4. The total for days 1 to 4 is 1 + 1 + 2 + 3 = 7.

**Why this example?** It has a tie at the top and a new low that removes an older start, the two places where mistakes happen.

### Brute force

For every question walk from every first day. That is about q times n squared, far too slow for 30000 of each.

### Optimal

Sweep the last day j. The starts i with no lighter day in i..j form an increasing stack: a new lighter day removes the heavier ones for ever. Among them, j accepts those after the previous strictly heavier day. In a segment tree over starts keep a flag "in the stack" and a history count. For day j add 1 to the history of each flagged start in that range with a lazy tick. After day r, the answer is the sum of histories over l..r, since later days are not added yet.

## Writing The Solution

Read the input, call `countRecoveries`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:puppy-weight-light-to-heavy-run]]

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: changing flags without first pushing the waiting ticks down, so old time is counted with new flags.

**Offline by the right end, a history-sum tree turns "count all pairs" into one range sum.**
