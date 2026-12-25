## Problem

**Place all boxes, keeping each neighbouring gap inside its range, at the smallest total weighted movement.**

```text
Input   Output
3       6
0 1
1 5
10 1
3 5
3 5
```

The middle box is costly, so it stays at 1. The first box must be at least 3 before it and goes to −2, and the third can be at most 5 after it, at 6.

## Understand The Problem

- A choice for an earlier box can change when a later box arrives.
- The allowed gap may differ at every step and may force an exact distance.
- Weights mean that one box counts like many.

> **Note:** The answer needs only the cost, so the marks themselves are never rebuilt.

## Coming Up With The Solution

### Example 1: two boxes that must touch

Take wishes 0 (weight 1) and 10 (weight 4) with a gap of 2 to 3. Box 2 is heavy, so it stays at 10. Box 1 comes as near to 0 as the gap allows, mark 7, and costs 7.

**Why this example?** It shows that an earlier box moves for a heavier later one.

### Brute force

For every mark keep the best cost and try every gap. The marks spread over 10^8, so this is impossible for the real limits.

### Optimal

Let `f(x)` be the best cost with the last box at `x`. It is convex. The step to the next box takes the minimum of `f` over `x − r` to `x − l`: the falling part moves right by `l` and the rising part by `r`. Then `w · |x − a|` is added. Store the break points in a max heap and a min heap with one shift each. Adding `w · max(0, x − a)` pushes `a` on the left and moves the top `w` units right; the other half is the mirror. Each moved unit adds its distance to `a`.

## Writing The Solution

Read the input, call `cheapestShift`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:letter-boxes-shift-with-gap-li-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: shifting every stored point one by one, which is quadratic, or forgetting that a heap entry may be split.

**A convex table over huge coordinates can live as two heaps of break points and two shifts.**
