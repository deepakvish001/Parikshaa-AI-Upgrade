## Problem

**Find the largest value of `(h[i] + h[j]) * (x[j] - x[i])` over two poles.**

```text
Input       Output
5           48
1 3 4 8 9
2 5 1 4 3
```

The second pole has height 5 and the last one height 3, and they are 6 steps apart, so the value is 48. No other pair reaches it.

## Understand The Problem

- `x` is strictly increasing, so the width of a sheet is never zero.
- The value is twice the area, so it is always a whole number.
- It can reach 2 * 10^18, which needs a 64-bit type.

> **Note:** The sheet may pass poles that are taller than both of its ends. Only the two chosen poles matter.

## Coming Up With The Solution

### Example 1: two records on each side

Take distances 0, 4, 5 and heights 6, 2, 7. The left records are the first and third pole. The right record is only the third pole. The answer is (6 + 7) * 5 = 65.

**Why this example?** It shows that the short middle pole is never an end.

### Brute force

Try every pair. With 40000 poles that is 8 * 10^8 pairs, far too slow.

### Optimal

If an earlier pole is at least as tall as pole `i`, it beats `i` as a left end: it is farther and not shorter. So left ends are strict prefix maxima, and right ends are strict suffix maxima. Now take left ends `a < b` and right ends `c < d`. The gain of moving from `c` to `d` is larger for `b` than for `a`, because `h[b] > h[a]`, `h[d] < h[c]` and `x[b] > x[a]`. So the best partner only moves to the right as the left end moves right. Solve the middle left end by scanning its range of partners, then recurse on each half with the range cut at the chosen partner. Each depth of the recursion scans O(n) partners.

## Writing The Solution

Read the input, call `bestSheet`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-pole-largest-shade-sheet-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: moving the shorter of two pointers, as in the water container problem. Here the value uses both heights, so that rule loses answers.

**Throw away dominated ends first, then look for a best partner that moves only one way.**
