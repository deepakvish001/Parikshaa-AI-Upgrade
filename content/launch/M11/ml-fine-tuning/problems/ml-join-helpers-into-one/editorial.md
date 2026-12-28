## Problem

**Join several tuned models by trimming their changes, voting on a direction for every place and averaging only those that agree.**

```text
Input         Output
1             2
3 4 50 1.00   15.000000000 20.000000000 22.000000000 49.000000000
1 1 2
10 20 30 40
16 21 30 35
14 20 22 42
7 20 29 49
```

Place 1 has changes 6, 4 and -3 with tickets 1, 1 and 2. The vote is 4, so -3 is left out and the average of 6 and 4 is 5.

## Understand The Problem

- The trim looks at changes, not at weights, and at each helper alone.
- The number of kept changes is rounded up, so every helper keeps at least one.
- A kept change of 0 agrees with nobody and does not make a place disputed.

> **Note:** Averaging only over those that agree matters. Dividing by all helpers would shrink a change that only one helper needed.

## Coming Up With The Solution

### Example 1: one place, three helpers

Kept changes 8, -2 and -3 with tickets 1, 2 and 1. The vote is 8 - 4 - 3 = 1, so up wins although two helpers go down. Only the 8 counts, and the joined change is 8.

**Why this example?** A count of helpers would have chosen down, and a plain weighted average would have given 0.25.

### Brute force

Pick the largest remaining change of each helper again and again, then settle each place with loops. With 20,000 places and 20 percent kept that is tens of millions of steps for each helper.

### Optimal

Work on whole tables. Subtract the base, then sort the negated absolute values of each row with a stable sort: equal sizes stay in the order of their places. Copy the first entries of each row into a table of zeros. Multiply by the tickets, add up the columns and take the sign. The entries with that sign form a true and false table; it masks both the sum of changes and the sum of tickets. Divide where there is a winner. All sums are whole numbers, so a vote of 0 is exact.

## Writing The Solution

Read the input, call `join_helpers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(K · d log d) and the extra space is O(K · d).

Common mistake: Reversing a rising sort to get the largest first. This also reverses equal sizes, and the wrong places survive the trim.

**Trim alone, vote together, then average only the winners.**
