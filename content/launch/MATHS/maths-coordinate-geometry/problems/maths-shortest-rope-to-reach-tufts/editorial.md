## Problem

**Find the smallest whole rope length that reaches at least k tufts, and count the tufts it reaches.**

```text
Input   Output
5 3     5 3
0 0
3 4
0 2
5 1
6 0
1 0
```

The squared distances are 25, 4, 26, 36 and 1. The third smallest is 25, the square of 5. The tuft at 26 is just outside.

## Understand The Problem

- A tuft on the circle counts.
- `r` is a whole number, `px py` is the post.
- With `r` rounded up, more than `k` tufts may be reached.

> **Note:** Squared distances are integers up to 8·10^18, which fit in 64 bits. In JavaScript use BigInt.

## Coming Up With The Solution

### Example 1: rounding up adds a tuft

Post at (0,0), tufts (2,3), (4,0) and (0,4), with k = 1. The squared distances are 13, 16 and 16. The smallest is 13. No whole square equals it: 3² = 9 is too small, 4² = 16 works. So r = 4, and all three tufts are reached. The answer is 4 3.

**Why this example?** The rounding changes the count from 1 to 3, which is easy to forget.

### Brute force

Guess a length, count the tufts inside, and binary search on the guess. It is correct but looks at all tufts about 32 times.

### Optimal

A tuft is reached exactly when its squared distance `D` satisfies `D ≤ r²`. At least `k` tufts are reached exactly when the k-th smallest `D` is at most `r²`, so `r` is the smallest integer with `r² ≥ d` for that value `d`. A float square root of a number near 10^18 can be off by one, so correct it with integer multiplications. Then count every `D ≤ r²`.

## Writing The Solution

Read the input, call `shortestRope`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-shortest-rope-to-reach-t-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: trusting `sqrt`: for `d = 10^18 + 1` it returns exactly 10^9.

**Compare squares, and let integers have the last word.**
