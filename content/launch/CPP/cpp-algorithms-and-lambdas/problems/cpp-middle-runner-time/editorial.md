## Problem

**How do you find the middle time and the two total gaps without ordering everyone?**

```text
Input            Output
5                62 6 12
62 58 71 60 65
```

In order the times are 58 60 62 65 71, so the middle is 62. The two faster runners are 4 and 2 ahead, the two slower ones 3 and 9 behind.

## Understand The Problem

- The list is in lane order, not in speed order.
- For even `n` the middle place is the left one of the two.
- The sums do not care about the order inside a side.

> **Note:** only the value at the middle place and the two groups matter.

## Coming Up With The Solution

### Example 1: an even count with a tie

Take 8 2 6 2. Place `(4 - 1) / 2 = 1` is wanted. `nth_element` leaves a 2 at place 1, with the other 2 before it and 8 and 6 after it in either order. So `ahead` is 0 and `behind` is 6 + 4 = 10.

**Why this example?** it has an even count, a repeated value and a side whose order is not fixed.

### Brute force

Sort everything and read place `k`. It is correct and passes, but orders far more than the question asks. Picking the smallest remaining time one by one is much worse and too slow for 80000 runners.

### Optimal

`nth_element(first, first + k, last)` rearranges the range so that position `k` holds exactly what sorting would put there. Everything before it is not larger and everything after it is not smaller. It takes linear time on average. Then add `mid - t` over the left side and `t - mid` over the right side. Each sum may reach tens of thousands of millions, so both are `long long`.

## Writing The Solution

Read the input, call `middleReport`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: taking place `n / 2`, which moves one step too far for an even count, or printing a side as if it were sorted.

**When you need one position and its two sides, do not sort.**
