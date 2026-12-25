## Problem

**Move the platforms as little as possible so that every ladder fits.**

```text
Input         Output
4             4
10 18 12 19
1 2 5
1 3 6
2 1 4
```

The top stays at 10. Platform 2 moves 3 metres, platform 3 moves 1 metre, platform 4 stays: 4 in all.

## Understand The Problem

- Only the difference between the two ends of a ladder matters.
- Depths can be as large as 10^9, so no table over depths fits.

> **Note:** f(x) is the least cost of a platform's part when it hangs at x. It is convex: it falls, is flat, then rises.

## Coming Up With The Solution

### Example 1: one ladder

A lone platform at 18 has the bend 18 on both sides. Its ladder has 2 to 5 metres. For the parent, the cost is 0 from 13 to 16: the left bend became 18 - 5 and the right bend 18 - 2.

**Why this example?** A window does not add bends. It only pulls the two sides apart.

### Brute force

A table over all depths needs billions of cells for each platform.

### Optimal

Keep the bends of the falling side in one heap and those of the rising side in another, each with one shift. A ladder adds -h to the left shift and -l to the right shift. To add max(0, a - x), push a to the right heap, move the smallest one r to the left heap and pay a - r. The other side is the mirror image. When children meet, add the bends of the smaller into the larger. Each bend is moved O(log n) times.

## Writing The Solution

Read the input, call `leastShift`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hanging-platforms-in-the-shaft-run]]

The time complexity is O(n log^2 n) and the extra space is O(n).

Common mistake: joining left with left and right with right. The lowest parts may be far apart, and then the lowest cost grows.

**A convex cost on a tree is two heaps, two shifts and one number.**
