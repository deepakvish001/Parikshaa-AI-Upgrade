## Problem

**Find the smallest whole enlargement of a grid polygon that has at least m grid points strictly inside.**

```text
Input   Output
4 20    3
0 0
2 0
2 2
0 2
```

The square of side 2 has twice area 8 and 8 border points. For k = 2 there are (32 − 16)/2 + 1 = 9 inside points, for k = 3 there are (72 − 24)/2 + 1 = 25, so the answer is 3.

## Understand The Problem

- The corners move to `(k·x, k·y)`, so the shape stays the same.
- Only points strictly inside count.
- `m` may be as large as 10^18.

> **Note:** The formula works for any simple polygon with corners on grid points, convex or not.

## Coming Up With The Solution

### Example 1: the smallest triangle

Take the triangle `(0,0)`, `(1,0)`, `(0,1)` and m = 6. Twice the area is 1 and the border has 3 points. For k = 4 the count is (16 − 12)/2 + 1 = 3. For k = 5 it is (25 − 15)/2 + 1 = 6. So the answer is 5.

**Why this example?** The area here is tiny, so the answer grows like the square root of m and can pass a billion.

### Brute force

Try k = 1, 2, 3 and so on, and count each time. The answer can be about 1.4 billion, so this is far too slow.

### Optimal

Pick's theorem says `2A = 2I + B − 2`. After enlarging, the area term is `2A·k²` and the border term is `B·k`, so `I = (2A·k² − B·k)/2 + 1`. Compute `2A` with the shoelace formula and `B` with a gcd for every side. The count never falls as k grows, so binary search k between 1 and 3·10^9. The product can pass 64 bits: use `__int128` or big integers.

## Writing The Solution

Read the input, call `smallestScale`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rose-bed-enlarged-on-grid-run]]

The time complexity is O(n log C + log K) and the extra space is O(n).

Common mistake: multiplying `2A·k·k` in 64 bits. The search tries large k first, and the value wraps around.

**Area and border give the inside count without visiting one point.**
