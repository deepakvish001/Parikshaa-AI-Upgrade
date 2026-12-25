## Problem

**Find the smallest possible longest walk and count the corners that reach it.**

```text
Input   Output
4       3 2
0 0
4 2
1 3
2 2
```

The houses (0, 0) and (4, 2) are 6 metres apart, so D cannot be below 3. Exactly two corners reach 3.

## Understand The Problem

- A walk is `|a - c| + |b - d|`, not a straight line.
- The booth must be at an integer corner.
- With huge coordinates the answer and the ranges need 64 bits.

> **Note:** A turn of the map changes tilted squares into upright ones.

## Coming Up With The Solution

### Example 1: a case where D grows

Take houses `(0, 0)` and `(1, 1)`. Here `u` is 0 and 2, `v` is 0 and 0. With `D = 1` we need `u = 1` and `v` from -1 to 1. The pairs with equal parity are (1, -1) and (1, 1): the corners (0, 1) and (1, 0).

**Why this example?** It shows that only some pairs in the rectangle are real corners.

### Brute force

Try each corner near the houses and measure the longest walk. With coordinates up to a billion that is far too much work.

### Optimal

Let `u = x + y` and `v = x - y`. Then `|dx| + |dy|` equals the larger of `|du|` and `|dv|`. So every house is within `D` when `u` lies in `[max u - D, min u + D]` and `v` in the same kind of range. Start with half of the wider range, rounded up. A corner needs `u` and `v` of the same parity, so count even with even and odd with odd. If the count is zero, add 1 to `D`; once is enough.

## Writing The Solution

Read the input, call `boothSpots`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-booth-for-scattered-houses-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: counting all pairs, or half of them. When the ranges are narrow, the real share can be all or none.

**For street distance, turn the map by 45 degrees and then watch the parity.**
