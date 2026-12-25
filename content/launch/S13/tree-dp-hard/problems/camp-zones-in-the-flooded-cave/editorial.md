## Problem

**For each forecast, count the connected sets with cavern 1 and no flooded cavern, modulo 1009.**

```text
Input     Output
5 3       6
1 1 3 3   3
1 4       2
2 2 5
1 3
```

Dry, cavern 3 is the top of 4 zones. When 4 floods, 2 are left, so cavern 1 has (1 + 1) · (2 + 1) = 6.

## Understand The Problem

- f(v) counts the zones whose top is v: the product of f(c) + 1 over the children. A leaf has 1.
- A flooded cavern has f = 0, and nothing below it matters.

> **Note:** The factor f(c) + 1 can be 0 modulo 1009, for example when f(c) = 1008.

## Coming Up With The Solution

### Example 1: one way up

On a way up, f is 1 at the bottom. The other children of the next two caverns give products 2 and 3. Then f becomes 2 · (1 + 1) = 4, and then 3 · (4 + 1) = 15. Joined, the two steps are 6 · f + 9.

**Why this example?** The pair (6, 9) does not depend on the flood below, so it can be prepared once.

### Brute force

Count everything again for each forecast: 50000 · 50000 is 2.5 billion steps.

### Optimal

Prepare f for the dry cave, and for each cavern the step to its parent, h · (f + 1). Join the steps into jumps of 1, 2, 4, ... passages. For a forecast, keep only the flooded caverns, the meeting places of neighbours in depth-first order, and cavern 1. Go through them from the deepest. Jump to just below the next kept cavern, then swap that child's old factor for the new one.

## Writing The Solution

Read the input, call `campZones`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:camp-zones-in-the-flooded-cave-run]]

The time complexity is O((n + S) log n), S is the sum of k and the extra space is O(n log n).

Common mistake: dividing by a factor that is 0. Keep the product of the other factors and the number of zeros.

**Few changes, long quiet ways: join the quiet steps once and visit only the places where something happens.**
