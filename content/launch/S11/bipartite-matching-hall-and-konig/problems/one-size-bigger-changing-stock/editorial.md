## Problem

**After every change of one size, find how many actors stay without a costume.**

```text
Input   Output
3 2     1
2 1 0   0
1 1 1
3 1 1
1 1 1
```

Sizes hold 2, 1, 1 actors and 1, 1, 1 costumes after the first change, so one actor is left. Then size 1 has one actor and all three fit.

## Understand The Problem

- An actor can go one size up, never down.
- A change replaces both numbers of one size.
- The answer is the best possible, not what some fixed habit gives.

> **Note:** The greedy from left to right is easy, but running it again after every change is too slow.

## Coming Up With The Solution

### Example 1: four sizes in a chain

Actors 2, 2, 2, 2 and costumes 0, 2, 2, 2. The two size 1 actors take size 2. The two size 2 actors take size 3, and so on. The two size 4 actors have nothing left: 2 are left out, though only the first size has no costume.

**Why this example?** One missing size at the far left is felt at the far right.

### Brute force

Run the greedy again after every change. That is 20000 sizes times 20000 changes.

### Optimal

At size s serve the waiting actors of size s - 1 first, since this is their last chance. The only thing carried forward is the number waiting, x. A leaf sends on clamp(x + p - c, 0, p). Clamps of this shape stay clamps when joined. The number that a block fails to serve, counting those it sends on, is g(0) + max(0, x - t): each extra waiting actor is either absorbed or, after some point, always spills. So each block needs five numbers, joined in O(1).

## Writing The Solution

Read the input, call `leftUndressed`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-size-bigger-changing-stock-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: using only the worst single stretch of sizes. Several separate stretches add up.

**If a greedy carries one number, its blocks may compose.**
