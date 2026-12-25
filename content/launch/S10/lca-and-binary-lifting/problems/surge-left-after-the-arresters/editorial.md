## Problem

**For each strike, apply to w every arrester from u to pole 1 and print what is left.**

```text
Input            Output
5 3              6
1 2 3 4          1
50 7 90 30 100   0
5 80
4 29
3 90
```

The strike of 80 meets 100, 30, 90, 7 and 50 in this order. Only 30 and 7 are not larger than the surge at that moment, giving 20 and then 6.

## Understand The Problem

- An arrester with a rating above the surge does nothing.
- A rating equal to the surge turns it into 0.
- The arresters of both ends, pole `u` and pole `1`, count.

> **Note:** The order is from u to the substation and cannot be changed: mod gives different results in another order.

## Coming Up With The Solution

### Example 1: skipping most poles

Take a chain with ratings, from the far pole down to the station, 50, 200, 12, 90, 3 and a surge of 100. Rating 50 acts, leaving 0, so the rest do not matter. With a surge of 49 the first to act is 12, leaving 1, and nothing else acts.

**Why this example?** It shows that the next useful pole can be far away, and there are only a few of them.

### Brute force

Walk to the substation and apply every arrester. A chain of 30000 poles and 20000 strikes need 600 million steps.

### Optimal

If r is at most s, then s mod r is less than s / 2. So at most about 30 arresters can act for one strike. To find the next one, keep the smallest rating of each block of 2^k poles going up. Jump over a block when its smallest rating is larger than the surge. Where you stop is the next pole that acts. Apply it, step to its parent and repeat until the surge is 0 or you pass pole 1.

## Writing The Solution

Read the input, call `surgeLeft`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:surge-left-after-the-arresters-run]]

The time complexity is O((n + q · log W) · log n), W is the largest surge and the extra space is O(n log n).

Common mistake: taking only one remainder with the smallest rating of the whole path.

**When every real change halves a value, look for the next change and skip the rest.**
