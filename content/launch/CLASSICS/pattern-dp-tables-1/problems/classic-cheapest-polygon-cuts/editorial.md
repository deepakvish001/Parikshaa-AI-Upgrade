## Problem

**Split a convex polygon into triangles so that the sum of corner products is as small as possible.**

```text
Input       Output
5           38
1 2 3 4 5
```

With the ropes from the pole numbered 1, the triangles cost 1×2×3, 1×3×4 and 1×4×5, that is 6 + 12 + 20 = 38.

## Understand The Problem

- `w` goes around the polygon, so the last pole is a neighbour of the first.
- Every split of `n` corners has exactly `n - 2` triangles.
- With `n = 3` there is nothing to choose.

> **Note:** Ropes may not cross.

## Coming Up With The Solution

### Example 1: a case where the smallest pole is not used by the rope

Take 10, 11, 100, 11. A rope from 10 to 100 makes two pieces of price 11000 each, 22000 in all. A rope between the two poles of 11 makes pieces of 1210 and 12100, 13310 in all.

**Why this example?** It shows that the obvious rule of using the smallest pole fails.

### Brute force

Cut off one corner at a time and try every order. The number of orders grows like a factorial, so it stops working long before 300 poles.

### Optimal

The side between pole i and pole j of a run belongs to one triangle. Choose its third corner k. The triangle costs w[i]·w[k]·w[j]. What is left is the run from i to k and the run from k to j, and they are independent. So the cost of a run is the smallest, over all k, of the two smaller costs plus that product. A run of two poles costs 0. Fill the table by increasing length, and the run of all poles is the answer.

## Writing The Solution

Read the input, call `smallestBill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-cheapest-polygon-cuts-run]]

The time complexity is O(n^3) and the extra space is O(n^2).

Common mistake: cutting greedily, or filling the table in an order that reads runs not yet solved.

**When one choice splits a ring into two independent runs, think of a table over intervals.**
