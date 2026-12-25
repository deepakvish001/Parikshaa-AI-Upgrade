## Problem

**Clear the first L beds and the last n-m+1-L beds, and report the water in the beds between.**

```text
Input       Output
5 2 2       1
2 5 7 9 6
1 1
```

With pattern 1 1 the left starts clear beds 0 and 1 with strengths 2 and 3. The right starts clear beds 4 and 3 with strengths 6 and 3. Bed 2 keeps 7 - 3 - 3 = 1.

## Understand The Problem

- There are `n-m+1` start beds, and exactly that many beds must become zero.
- The unknowns are the strengths; only the leftover beds are asked.
- All arithmetic is modulo 998244353.

> **Note:** With `L = 0` this is division of polynomials with remainder; with `L = n-m+1` it is division of power series from the front.

## Coming Up With The Solution

### Example 1: one bar, two sides

Take beds `4 6 5`, pattern `2 1` and `L = 1`. Start 0 must clear bed 0, so its strength is 2 and bed 1 becomes 4. Start 1 must clear bed 2, so its strength is 5 and bed 1 becomes -6.

**Why this example?** It shows that the middle bed gets water taken from both sides.

### Brute force

Run the bar start by start, from the left for the first `L` and from the right for the others. With 80000 beds and a bar of 40000 this is about 1.6 billion steps.

### Optimal

Bed `b` below `L` is touched only by starts up to `b`, so the first `L` strengths solve `q·g = f` up to `x^L`: multiply `f` by the series inverse of `g`. The last beds are touched only by the other starts, so the same works after reversing `f` and `g`. Both inverses come from Newton's method with fast multiplication. Finally subtract `q1·g` and `q2·g` shifted by `L` and print beds `L` to `L+m-2`.

## Writing The Solution

Read the input, call `leftOver`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-farm-sprinkler-two-ends-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: running ordinary division and printing its remainder. It clears the wrong beds as soon as `L` is not 0.

**Look at each end separately: who can touch it decides everything.**
