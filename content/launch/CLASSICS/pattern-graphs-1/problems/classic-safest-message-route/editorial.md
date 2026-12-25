## Problem

**Find the best chance that a letter from office `s` reaches office `t`.**

```text
Input     Output
4 4 1 4   0.720000000
1 2 90
2 4 80
1 3 50
3 4 90
```

Going 1, 2, 4 multiplies 0.9 by 0.8 and gives 0.72. Going 1, 3, 4 gives 0.45, so 0.72 is printed.

## Understand The Problem

- A route's chance is the product of its path chances, not the sum.
- A path works both ways, and two paths may join the same offices.
- If `s` equals `t`, the answer is 1; if nothing connects them, 0.

> **Note:** A longer route can be better than a short one, so counting paths does not help.

## Coming Up With The Solution

### Example 1: a detour that beats the direct path

Take a direct path of 50 percent from office 1 to 3, and two paths of 80 percent through office 2. The detour gives 0.8 × 0.8 = 0.64, which beats 0.5.

**Why this example?** The first chance found for office 3 is 0.5, and it is not the final one.

### Brute force

Go over all paths again and again and improve both ends until nothing changes. It can take `n` passes of `m` paths, which is about 800 million steps.

### Optimal

Every path multiplies by at most 1, so a route's chance never grows as it gets longer. Keep the best known chance for each office, and put it in a max-heap. Pop the largest one. No other route can beat it, because every other route starts from a smaller value and can only shrink. Offer each neighbour the popped chance times the path's chance, and push it when it improves. Skip popped entries that are old. Stop when `t` is popped.

## Writing The Solution

Read the input, call `bestChance`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-safest-message-route-run]]

The time complexity is O((n + m) log n) and the extra space is O(n + m).

Common mistake: marking an office as finished when it is first reached, or adding the losses instead of multiplying the chances.

**When every step only shrinks the value, the best one can be fixed first.**
