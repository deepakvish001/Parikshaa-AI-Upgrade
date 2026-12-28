## Problem

**Turn and shift one scan until its points and their nearest partners in the other scan no longer change.**

```text
Input      Output
1          1.000000 0.000000 0.000000 0.000000 1.000000 0.000000 0.000000 0.000000 1.000000
4 4 3 10   -0.500000 0.000000 0.000000
0.5 0 0    1 0.000000
4.5 0 0
0.5 3 0
9 9 5
0 0 0
4 0 0
0 3 0
-6 2 1
```

The 3 real points are all shifted by the same 0.5, so the first fit is already exact and the second round only confirms it.

## Understand The Problem

- Every fit starts from the points as given, so small rounding errors never pile up.
- Trimming looks at the distances of this round; a point may come back later.
- Only finitely many pairings exist and no step makes the kept sum larger, so the loop ends.

> **Note:** The result depends on the start. From a large turn the loop may settle in a wrong place with a large error.

## Coming Up With The Solution

### Example 1: one point with a wrong partner

One evening point sits at 0.6 between morning points 0 and 1 and is tied to 1. Two others, better tied, pull the scan back by 0.4. Now it sits at 0.2, its partner becomes 0, and the next fit is made with a better pair.

**Why this example?** It shows how good pairs repair a bad one.

### Brute force

Loop over all pairs of points in every round. With 2,000 points and 25 rounds that is 100 million distances, far too slow in plain Python.

### Optimal

Squared distances for the nearest search come from one matrix product. After centring, $A^\top B = U S V^\top$ gives $R = V\,\text{diag}(1, 1, d)\,U^\top$ with $d = \det(V U^\top)$, and $t$ takes one mean to the other.

## Writing The Solution

Read the input, call `snap_scans`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rounds · n · m) and the extra space is O(n · m).

Common mistake: Leaving out $d$. It works on every full 3-D test and then turns a flat lot upside down as a mirror image.

**Pair, trim, fit; and always ask whether the rotation is really one.**
