## Problem

**Measure how far apart two groups of points are in four ways: nearest pair, farthest pair, mean pair, and growth of squared spread.**

```text
Input   Output
2       5.000000 5.000000 5.000000 10.666667
2 1 2   4.000000 8.000000 6.000000 36.000000
0 0
0 6
4 3
2 2 1
1
3
7
9
```

In case 1 both distances are 5, so the first three answers agree. Ward uses the means, 4 apart, and the sizes 2 and 1: 2/3 of 16 is 10.666667.

## Understand The Problem

- A pair always has one bird from each flock, never two from the same.
- The average is over pairs, not over birds.
- Ward is in squared units, so it is not comparable with the other three.

> **Note:** Two flocks can share a mean point and still be apart. Then Ward is 0 while the other three are not.

## Coming Up With The Solution

### Example 1: three birds on a wire

`A` holds 0 and 2, `B` holds 7. The distances are 7 and 5: single 5, complete 7, average 6. The means are 1 and 7, so Ward is 2/3 of 36, which is 24.

**Why this example?** All four answers are different here, so a mixed-up formula shows at once.

### Brute force

Loop over the pairs, keep the smallest, the largest and the sum. For Ward compute the squared spread three times and subtract. With 640,000 pairs in plain Python this takes seconds.

### Optimal

One broadcast subtraction, `(n, 1, d)` minus `(1, m, d)`, gives every difference. Square, sum over the last axis and take the root: a table of shape `(n, m)`. Its min, max and mean are the first three answers. For Ward take both means over axis 0 and multiply their squared distance by `n * m / (n + m)`.

## Writing The Solution

Read the input, call `four_gaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * m * d) and the extra space is O(n * m * d).

Common mistake: Using the distance of the two means as the average gap. Distances do not cancel as positions do, so the mean over pairs is at least that large.

**Three gaps read the table of pairs; Ward reads only the means and the sizes.**
