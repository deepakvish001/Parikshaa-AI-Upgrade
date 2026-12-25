## Problem

**Add the doubled areas of the triangles made by the pillar and every pair of posts.**

```text
Input   Output
4       6
1 0
0 1
-1 0
0 -2
```

With four posts there are six pairs. Their values add to 6. Two pairs sit on one line through the pillar and give zero.

## Understand The Problem

- Each pair is counted once.
- The answer is the sum of absolute cross products.
- Overlapping flags are counted separately.

> **Note:** Flags overlap, so this is not the area of any shape.

## Coming Up With The Solution

### Example 1: three posts after folding

Take posts (2,0), (1,1) and (0,-3). The third flips to (0,3). By angle they are (2,0), (1,1), (0,3). Start with sum (0,0). Add (2,0): total 0. Add (1,1): cross((2,0),(1,1)) = 2. Sum is (3,1). Add (0,3): cross((3,1),(0,3)) = 9. The total is 11, the same as 2 + 6 + 3 by pairs.

**Why this example?** It shows one flipped point and how the running sum replaces two pairs at once.

### Brute force

Compute every pair. With 50000 posts this is more than a billion cross products.

### Optimal

Replacing a point by its opposite keeps every `|cross|`. So move all points to the half plane from angle 0 up to 180 degrees. Sort them by angle. Now each earlier point p and later point q have `cross(p, q) ≥ 0`, so no absolute value is needed. Cross product is linear: the sum of `cross(p, q)` over earlier p equals `cross(S, q)`, where S is their vector sum. One pass gives the total.

## Writing The Solution

Read the input, call `totalCloth`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:temple-flags-for-every-lamp-pa-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: keeping the absolute value outside the running sum, or sorting around the full circle without folding.

**Remove the absolute value by ordering, then add vectors first.**
