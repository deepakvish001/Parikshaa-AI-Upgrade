## Problem

**Compare each shopper's mean distance to the own group with that to the nearest other group.**

```text
Input   Output
1       0.516667
3 1     0.775000 0.000000
0
2
10
4 4 7
```

Two shoppers sit 2 apart and about 9 from the third, so they score near 0.8; the lonely third scores 0.

## Understand The Problem

- `a` leaves the shopper out, so its divisor is the group size minus 1.
- `b` looks at whole groups, not at the nearest single shopper.
- Group numbers are names: they can be large and have gaps.

> **Note:** The score needs no true labels. That is why it is used to compare different numbers of groups on the same shoppers.

## Coming Up With The Solution

### Example 1: a border shopper

Group A at 0 and 4, group B at 6 and 8. For the shopper at 4: a = 4, b = (2 + 4) / 2 = 3. The score is (3 - 4) / 4 = -0.25, so B is the closer group. For the shopper at 0: a = 4, b = 7, score 3 / 7 = 0.43.

**Why this example?** Two shoppers of one group get opposite signs, which a single number for the group would hide.

### Brute force

Walk over all pairs and collect the distances group by group. With 3,000 shoppers that is 9 million distances in a plain loop, too slow.

### Optimal

Compute the distance matrix with NumPy, sort its columns by group and add each block of columns. This gives an `n` by groups table of sums. Divide the own column by size minus 1 and the others by their size, hide the own column and take the row minimum.

## Writing The Solution

Read the input, call `fit_score`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2 d) and the extra space is O(n^2).

Common mistake: Leaving a lonely shopper with a = 0, which gives the best score 1 to a group that proves nothing.

**One table of sums, shopper by group, holds both halves of the score.**
