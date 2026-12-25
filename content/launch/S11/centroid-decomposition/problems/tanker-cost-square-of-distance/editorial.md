## Problem

**After flips of open junctions, report the sum of squared distances from the tank to all open ones.**

```text
Input   Output
4 6     4
1 2     5
2 3     5
3 4     5
1 1
2 3
1 4
2 3
2 2
2 3
```

At junction 3 the open junction 1 is 2 pipes away, so the cost is 4. Junction 4 adds 1. At junction 2 the two are 1 and 2 pipes away.

## Understand The Problem

- `1 v` flips the state of junction `v`.
- `2 u` asks for the total cost, and changes nothing.
- The cost of one line is the square of its distance.

> **Note:** The answer can be around `6 · 10^13`, so use a 64-bit number.

## Coming Up With The Solution

### Example 1: two lines behind one junction

Put open lines at distance 1 and 3 from junction `c`, and the tank 2 pipes from `c` on another side. The distances are 3 and 5, so the cost is 34. With count 2, sum 4 and square sum 10: `2·4 + 2·2·4 + 10 = 34`.

**Why this example?** Three stored numbers give the answer without looking at the lines again.

### Brute force

Walk the whole tree at every tank event. With 40000 junctions and events that is over a billion steps.

### Optimal

Build the centroid tree: each junction has at most 16 centroids above it. A route from `u` to a line passes the highest common centroid `c`, so its length is `a + b`, and `(a + b)² = a² + 2ab + b²`. For each `c` keep count, `S1 = Σb` and `S2 = Σb²` of the open junctions in its part, and the same three for every branch (still measured from `c`). A flip updates them at every centroid above `v`. A query adds `cnt·a² + 2a·S1 + S2` for each `c` above `u`, using the part minus the branch that holds `u`.

## Writing The Solution

Read the input, call `filling_costs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tanker-cost-square-of-distance-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: forgetting to subtract the branch of `u`, whose lines are handled lower down with their real, shorter routes.

**To sum a polynomial of distances through a centroid, keep its moments.**
