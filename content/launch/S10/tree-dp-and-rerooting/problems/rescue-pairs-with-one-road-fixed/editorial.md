## Problem

**For each road, find the best total strength when that road must be a team.**

```text
Input   Output
5       12 6 12 5
1 2 4
1 3 6
3 4 8
3 5 1
```

Fixing road 1-2 uses villages 1 and 2. Among the roads that are left, road 3-4 is the best, so the total is 4 + 8 = 12.

## Understand The Problem

- A choice of teams is a set of roads with no shared village.
- Fixing road `u-v` removes both villages, and the branches left behind do not touch each other.
- Each road is asked on its own.

> **Note:** The fixed road may be a weak one. The answer must still contain it.

## Coming Up With The Solution

### Example 1: a line of four villages

Take the line 1-2-3-4 with strengths 3, 10, 3. Fixing the middle road leaves villages 1 and 4 alone, so the answer is 10. Fixing road 1-2 still allows road 3-4, so the answer is 6.

**Why this example?** The fixed road can force the total far below the free best, and the two ends of the line behave differently.

### Brute force

Remove the two villages of a road and run a tree DP again. That is O(n) for one road and O(n^2) for all of them, about 1.6 billion steps here.

### Optimal

Call the best value of a branch `full`, and its value with the top village unused `free`. Then `free` is the sum of the child `full` values, and `full` is `free` plus the largest gain `w + free(child) - full(child)`, or 0. The answer for road `p-x` is `w + free(x)` plus the value of `p` in the rest of the tree without `x`. Push these upper values down from the root. To leave child `x` out at `p`, keep the two best child gains, and also compare with the gain of pairing `p` with its own parent.

## Writing The Solution

Read the input, call `bestWithRoad`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rescue-pairs-with-one-road-fix-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: using the best gain even when it belongs to the child you just removed.

**To answer for every edge, know every branch from both sides.**
