## Problem

**Orders close routes and later finish. After each event, print the total length of canals covered by at least one open order.**

```text
Input       Output
6 4         5
1 1 2 2 3   10
4 7 2 3 5   5
1 4 5       18
1 6 3
2 1
1 4 6
```

Orders close 5 m, then 10 m together. After order 1 ends only 5 m stay. Order 3 overlaps order 2 on one canal, which is counted once, giving 18.

## Understand The Problem

- `length[i]` belongs to the canal from junction `i` to `parent[i]`.
- An order is named by its number, counted over the `1 a b` events only.
- A canal under several orders is counted once.

> **Note:** An order closes canals, not junctions, so the highest junction's own upward canal is not part of it.

## Coming Up With The Solution

### Example 1: two orders on one canal

Take junctions 1, 2, 3 in a line with lengths 10 and 3. Order 1 covers 1 to 3, total 13. Order 2 covers 1 to 2. Ending order 1 leaves the canal under order 2, so the total is 10, not 0.

**Why this example?** It shows why a yes or no mark is not enough: the number of covering orders matters.

### Brute force

After every event, collect the canals of all open orders in a set. With thousands of long orders this is billions of steps.

### Optimal

Give the canals numbers so that each heavy chain is consecutive; a canal takes the number of its lower junction. Every route is then a few ranges. The question becomes: add ranges, remove ranges that were added before, and report the covered weight. A segment tree does it. Each node holds cover, the number of added ranges that contain the whole node and were placed there. If cover is positive the node's value is its full length, else it is the sum of the two children. Since a removal touches exactly the nodes its addition touched, counts never need to move down. The answer is the root's value.

## Writing The Solution

Read the input, call `closedLength`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:dry-canal-length-under-repair-run]]

The time complexity is O(n + q log² n) and the extra space is O(n + q).

Common mistake: storing closed or open instead of a count.

**For union length with removals of earlier ranges, count covers per node and never push down.**
