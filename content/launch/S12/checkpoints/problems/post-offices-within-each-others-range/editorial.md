## Problem

**For every office, count the other offices whose distance is within both ranges.**

```text
Input       Output
4           3 2 3 2
10 3 8 20
1 2 2
2 3 2
3 4 5
```

Six pairs exist in a line of four offices. Only the pair 2 and 4 fails, because the distance 7 is more than the range 3 of office 2.

## Understand The Problem

- A range belongs to one office, and a pair needs both ranges.
- The answer is one number for every office, not one total.
- Distances reach 2.5·10^10, so 64-bit values are needed.

> **Note:** Equal is enough: a distance exactly `r` counts.

## Coming Up With The Solution

### Example 1: a star with three arms

Let office 1 be in the middle, with offices 2, 3, 4 at distances 2, 3, 4, and ranges 5, 5, 5, 5. From the middle, office 2 has room 5 − 2 = 3. It accepts office 3 (distance 3 ≤ 3, and room of 3 is 2 ≥ 2), so 2 and 3 are partners. Office 4 is 4 away from the middle, more than the room 3, so the pair 2 and 4 is not.

**Why this example?** It shows how one test on a path splits into two tests, one for each office.

### Brute force

A walk from every office costs O(n^2), which is 625 million visits for 25000 offices.

### Optimal

Take the centroid of the tree. For two offices in different subtrees the distance is du + dv, so both limits read `dv ≤ r_u − du` and `du ≤ r_v − dv`. Sort the offices by dv and by room r − d. Sweep the rooms in rising order, put the room of every v with dv small enough into a Fenwick tree, and count the rooms that are at least du. Do this for the whole part and add, then for each subtree alone and subtract: those pairs do not go through the centroid. Remove the centroid and repeat in the smaller parts. Every office is in O(log n) parts.

## Writing The Solution

Read the input, call `mailPartners`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:post-offices-within-each-other-run]]

The time complexity is O(n log^2 n) and the extra space is O(n).

Common mistake: forgetting to subtract the subtrees, or counting an office as its own partner. Treating the centroid as one more small group removes the self pair.

**A limit on a tree path often becomes two one-sided limits at a centroid.**
