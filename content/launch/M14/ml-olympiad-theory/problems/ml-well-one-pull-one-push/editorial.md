## Problem

**Find the exact lowest point of a parabola plus one corner on an interval, for many corners at once.**

```text
Input        Output
1            6.000000000 60.000000
2 3          5.500000000 50.500000
0 10         6.000000000 36.000000
1 1
8 4 0 10
5.5 4 0 10
4 -8 0 6
```

Two houses at 0 and 10 give 50 + 2(x - 5)^2. A pull of 4 moves the balance by 4 / (2 * 2) = 1, from 5 to 6, still left of the temple at 8.

## Understand The Problem

- The houses matter only through total weight W, weighted mean m and the cost at m.
- A negative `lam` turns the corner upside down, so the cost can have two dips.
- With W = 0 only the corner is left and the answer is an end or the corner.

> **Note:** With a positive `lam` this is the soft threshold behind lasso; a weight sticking at zero is a well sticking at the temple.

## Coming Up With The Solution

### Example 1: one house and a push

House at 0 with weight 1, temple at 1, lam -4, interval from -1 to 6. Left dip: 0 - 2 = -2, cut to -1: cost 1 - 8 = -7. Right dip: 0 + 2 = 2: cost 4 - 4 = 0. The answer is -1.

**Why this example?** The left dip still wins after it was cut; with the interval from 0 it would cost only -4, so costs must be compared after the cut.

### Brute force

Search each side by thirds and add all houses each time. For 30,000 houses and 8,000 offers that is far too much work.

### Optimal

Expanding around the mean proves that the houses cost R + W(x - m)^2. Left of c the slope is 2W(x - m) - lam, so the lowest point is m + lam / 2W; on the right it is m - lam / 2W. Each side is a convex parabola, so moving that point into the side's piece is exact. The best of these two, the corner and the ends is the answer.

## Writing The Solution

Read the input, call `best_spots`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q) and the extra space is O(q).

Common mistake: Choosing the better side on the open road and only then applying the interval.

**Split at the corner, solve each smooth piece exactly, and compare only at the end.**
