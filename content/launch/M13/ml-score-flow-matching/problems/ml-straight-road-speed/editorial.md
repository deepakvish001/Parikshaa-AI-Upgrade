## Problem

**Find the loss of a linear velocity model on straight roads, its gradient by the matrix, and the true average velocity at each drop.**

```text
Input   Output
1       0.250000
1 2 1   1.500000
1       0.999951
0
0
1 1
2
-2
0
0.5
1
```

The place is 1.5, the velocity 2 - 1 = 1, the error 0.5. The loss is 0.25 and the gradient 2 * 0.5 * 1.5 = 1.5. The end 2 fits a start of 1, the end -2 a start of 5, so the first is e^12 times likelier. The average velocity is 0.999951.

## Understand The Problem

- The loss sums over `d` and averages over the drops only.
- The average velocity does not use `pick`, only the place and the time.
- At time 0 the chances are the counts alone.

> **Note:** A model trained with the simple target, end minus start, moves towards the average velocity on its own, because the average has the least squared error.

## Coming Up With The Solution

### Example 1: two points and a drop in the middle

Points -1 and 1 with counts 3 and 1, place 0, time 0.5. Both starts are equally far, so the chances are 0.75 and 0.25. The average point is -0.5 and the velocity is -0.5 / 0.5 = -1.

**Why this example?** No single road through 0 has velocity -1: they have -2 and 2.

### Brute force

For each drop and each point work out the start and its chance. With 2000 drops, 300 points and 8 numbers these are about 5 million small steps.

### Optimal

The error of drop `i` in row `r` holds `A[r, k]` times `x[i, k]`, so the gradient is `2 / n` times errors transposed times places. For the average velocity fix the place: a drop that goes to `p_j` started at `(x - tau * p_j) / (1 - tau)`, and its velocity is `(p_j - x) / (1 - tau)`. The chance is the count times the Gaussian density of that start. The average moves inside: take the average point, subtract `x`, divide by the time left.

## Writing The Solution

Read the input, call `road_speed`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n m d + n d^2) and the extra space is O(n m d).

Common mistake: Comparing `x` with the point itself. At time tau the drops on the way to `p_j` gather round `tau * p_j`.

**One road gives the lesson; the average of all roads is the answer.**
