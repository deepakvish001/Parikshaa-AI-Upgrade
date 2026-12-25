## Problem

**Buy at least `n` helmets for the smallest amount.**

```text
Input               Output
23 50 10 400 5 30   980
```

Without cartons the order costs 1150. One carton costs 1080, two cartons cost 980 and three cost 1230, so the answer is 980.

## Understand The Problem

- A carton holds `k` helmets and you can take at most `m` of them.
- The fee `f` is paid once if there is any carton, and never otherwise.
- Extra helmets are allowed, so the order may overshoot `n`.

> **Note:** A carton can be worth it even when it brings more helmets than needed. It can also be a bad deal only because of the fee.

## Coming Up With The Solution

### Example 1: a limit that stops the order

Take n = 29, s = 100, k = 10, c = 500, m = 2 and f = 10. No carton costs 2900. One carton costs 500 plus 1900 plus 10, which is 2410. Two cartons cost 1000 plus 900 plus 10, which is 1910. A third carton is not allowed, so the answer is 1910.

**Why this example?** A third carton would be cheaper, but the limit forbids it, so every count has to be cut to `m`.

### Brute force

Try each number of cartons from 0 upwards and fill the rest with singles. With `k = 1` and large values this is billions of tries, far slower than needed.

### Optimal

Let `x` be the number of cartons. While `x` cartons do not pass the need and `x` is at least 1, one more carton adds `c - k*s` to the cost, the same every time. So the best in that range is at one of its two ends. Past the need, only the first rounded-up count can help. That leaves the counts 0, 1, `n // k` and the rounded-up `n / k`, each cut to `m`.

## Writing The Solution

Read the input, call `cheapestOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:helmet-order-carton-loading-run]]

The time complexity is O(1) and the extra space is O(1).

Common mistake: taking cartons only because one helmet is cheaper inside a carton. The fee can still make a few singles better.

**When the cost moves in a straight line, check only the ends.**
