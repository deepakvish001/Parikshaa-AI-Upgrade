## Problem

**Guess with single weights and weights for all pairs, then make one gradient step, without walking over the pairs.**

```text
Input         Output
1             3.00000000 6.00000000
2 3 1 0.1 0   0.90000000 0.90000000 0.00000000 1.90000000
1 2 0 3       0.80000000
1 0 1 4       0.50000000
1 1 0 2       1.90000000
1
0.5
2
```

Only trip 2 has an error, 2, so only the columns 0 and 2, which are not zero there, move; column 1 keeps its numbers.

## Understand The Problem

- A pair needs two different columns, so with one column that part is 0.
- `x` can be any number, not only 0 or 1.
- The penalty leaves out `w0`.

> **Note:** Because the pairs share the rows of `V`, the model can judge a pair it has never seen together. That is why it suits thin recommender tables.

## Coming Up With The Solution

### Example 1: three numbers

Let $a$ = 2, 3, 5 with `k` = 1. The pairs are 6 + 10 + 15 = 31. The sum is 10, its square 100, the sum of squares 4 + 9 + 25 = 38, and (100 − 38) / 2 = 31.

**Why this example?** Both ways are short enough to check by hand.

### Brute force

Two nested loops over the columns. At 2000 columns, 50 trips and `k` = 8 that is 800 million products, and the slopes cost even more.

### Optimal

Compute $S = XV$, one row of `k` sums per trip. The pairs are half of the sum of $S^2 - X^2 V^2$. For the slope, column $i$ meets everything in $s$ but itself: $x_i s - x_i^2 v_i$. Over all trips that is $X^\top (e \odot S)$ minus $V$ times $(X^2)^\top e$, divided by `m`, plus the penalty.

## Writing The Solution

Read the input, call `pair_model_step`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m * n * k) and the extra space is O(m k + n k).

Common mistake: Writing $X V^2$ in place of $X^2 V^2$. With columns of 0 and 1 both agree, so the fault hides until a real number arrives.

**When all pairs are wanted, square the sum and take out what is not a pair.**
