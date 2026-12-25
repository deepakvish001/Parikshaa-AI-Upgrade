## Problem

**Count the ways to bundle m labelled letters when exactly one bundle goes express.**

```text
Input   Output
3       1 3 10
1 1 1
1 1 1
```

With one way everywhere, 3 letters give 10: each split counted once for every bundle in it.

## Understand The Problem

- Letters are different, bundles have no order.
- The express bundle uses `e`, not `c`.
- There is exactly one express bundle.

> **Note:** The express bundle may hold all the letters, and then nothing is left to pack.

## Coming Up With The Solution

### Example 1: two letters with different weights

Let `c = [2, 3]` and `e = [5, 7]` for sizes 1 and 2. One express pair gives 7. Two singles with one express: 2 choices, times 5, times 2, which is 20. In all 27.

**Why this example?** It shows that the two kinds of weight never mix inside one bundle.

### Brute force

Fix the bundle of the first letter to build `f`, then choose the express letters. Both are sums over all sizes for every m, about n^2 operations, far too slow for 50000.

### Optimal

Divide the weights by factorials. Unordered ordinary bundles on different letters give `C^k / k!`, so their total is `e^C`. Choosing the express letters is one multiplication by `E`. So the answer series is `E · e^C`. Build the exponential by Newton's method, keeping the inverse alongside, then multiply each coefficient by `m!`.

## Writing The Solution

Read the input, call `expressPost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-post-office-one-express-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: putting `e` inside the exponential, which allows many express bundles.

**A part that happens exactly once is a plain factor; parts that happen any number of times go into the exponential.**
