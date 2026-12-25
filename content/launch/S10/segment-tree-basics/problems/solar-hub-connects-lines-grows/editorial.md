## Problem

**Find the final capacity and the number of connected lines for a starting capacity, while loads change.**

```text
Input        Output
5 3          42 5
3 9 1 20 4   22 4
2 5 0
1 4 30
2 5 0
```

With capacity 5, the loads 3, 1 and 4 fit and give 13. Now 9 fits and gives 22. Now 20 fits and gives 42. All 5 lines are connected.

## Understand The Problem

- A load equal to the capacity still fits.
- Connecting never makes the capacity smaller, so a line that fits now fits forever.
- Each trial starts from nothing.

> **Note:** Since fitting lines stay fitting, the order of connecting cannot change the result.

## Coming Up With The Solution

### Example 1: jumping, not walking

Take loads 2, 2, 3, 7, 50 and start 2. The loads up to 2 sum to 4, so the capacity is 6. The loads up to 6 sum to 7, so it is 9. The loads up to 9 sum to 14, so it is 16. Nothing new fits, and 4 lines are connected.

**Why this example?** Each jump takes a whole group at once, and it stops exactly when no new load appears.

### Brute force

Pass over all lines again and again until nothing changes. One trial can need many passes of 30000 lines.

### Optimal

Let `c` be the capacity. All loads up to `c` can be connected, so the next capacity is `s` plus their sum. Keep a segment tree over the sorted distinct loads, storing sum and count, and read a prefix. A change removes one value and adds another. Why few jumps? A load that is new in a later jump is larger than the capacity one jump earlier. So two jumps that add something more than double that earlier capacity. The capacity stays below about 3 · 10^13, so there are under 100 jumps.

## Writing The Solution

Read the input, call `hubRuns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:solar-hub-connects-lines-grows-run]]

The time complexity is O((n + q · log V) · log n) and the extra space is O(n + q).

Common mistake: stopping after a fixed number of jumps. A chain like 1, 2, 3, 5, 8, 13 needs one jump for each line.

**When every step at least doubles something, repeat the query and do not walk the items.**
