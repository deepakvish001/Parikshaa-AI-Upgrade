## Problem

**For each curve find the allowed gap with the smallest largest-possible error, for two ways of measuring a slope.**

```text
Input           Output
1               1.000000000 4.000000000 1.000000000 1.500000000
1 4 3 0.5 1.5
```

At h = 1 the forward plan loses 2 to the bend and 2 to the readings. The central plan loses only 0.5 and 1.

## Understand The Problem

- `m2` matters only for the forward plan and `m3` only for the central one.
- The limits cut off part of the valley; its lowest allowed point can be an end.
- `eps` equal to 0 means perfect readings, so nothing speaks for a large gap.

> **Note:** In code `eps` is the rounding error of a float. This is why people use a step near $10^{-8}$ for forward and near $10^{-5}$ for central, not $10^{-16}$.

## Coming Up With The Solution

### Example 1: a tight limit

Take eps = 1, m2 = 1, limits 3 to 5. The free gap is √4 = 2, below 3. So h = 3 and the error is 1.5 + 0.6667 = 2.1667. The free gap would have had 2.

**Why this example?** It shows that the error must be worked out again after moving h.

### Brute force

Halve the range again and again, looking whether the error rises or falls in the middle. It works, but needs dozens of steps for each curve.

### Optimal

Set the derivative of each error to 0. Forward gives $h = \sqrt{4\varepsilon / A}$, central gives $h = (3\varepsilon / B)^{1/3}$. Each error falls before that point and rises after it, so an outside value moves to the nearer limit. With no bend the error only falls: take `hi`, or `lo` if `eps` is 0 too.

## Writing The Solution

Read the input, call `best_gaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Reporting the free gap's error after a limit has moved `h`.

**Balance the error that grows with the one that shrinks, then respect the limits.**
