## Problem

**Choose and order platforms so that no platform bears more than its limit and the tower is as high as possible.**

```text
Input   Output
3       9
1 1 2
1 5 3
4 9 4
```

All three platforms can stand together when the weakest one is on top.

## Understand The Problem

- `w[i]` is what platform `i` adds to the load of everything below it.
- `c[i]` limits the total above it, not only the neighbour.
- `h[i]` is what we want to add up.

> **Note:** The weights and limits reach a billion, so they cannot be an index of a table.

## Coming Up With The Solution

### Example 1: two platforms, one order works

Platform A weighs 10 and bears 1. Platform B weighs 1 and bears 20. A above B needs 10 ≤ 20, which is fine. B above A needs 1 ≤ 1, also fine. Here `w + c` is 11 for A and 21 for B, so B is placed lower.

**Why this example?** The heavier platform goes on top, which surprises many people.

### Brute force

Try every tower, platform by platform. With 200 platforms this is a factorial number of towers.

### Optimal

Let two neighbours have total weight `S` above them. If A is above B is allowed but the swap is not, the numbers show that `w(A) + c(A)` is below `w(B) + c(B)`. So some best tower has `w + c` growing downwards. Sort once. Read the platforms in that order and put each one under a tower or skip it. It fits when the tower weighs at most `c`. For each height keep only the lightest tower, because a lighter one is never worse. Walk the heights from high to low so a platform is used once.

## Writing The Solution

Read the input, call `tallestStack`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tallest-platform-tower-load-li-run]]

The time complexity is O(n · H + n log n), H is the sum of heights and the extra space is O(H).

Common mistake: Sorting by the limit alone or by the weight alone.

**When one quantity is huge and another is small, store the huge one as the DP value.**
