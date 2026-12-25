## Problem

**Place two post offices on a tree at the smallest total letter distance.**

```text
Input     Output
4         2
1 1 1 1
1 1
2 1
3 1
```

With the four villages in a line, cutting the middle road gives two parts of two villages, each costing 1.

## Understand The Problem

- Every village uses its nearer office.
- Both letters and road lengths are weights.
- Costs need 64 bits.

> **Note:** The villages that use one office form a connected part, so one road separates the two parts.

## Coming Up With The Solution

### Example 1: a line with a heavy end

Villages 1 to 4 in a line with 1 km roads and letters 1, 1, 1, 9. Cut the road 3-4: village 4 takes its office, the other three use village 2 for a cost of 2. That beats every other cut.

**Why this example?** A heavy village can deserve an office alone.

### Brute force

Trying all pairs of villages is about n³.

### Optimal

Cut the edge above `v`. In the lower part, the median is the deepest village on the heavy path from `v` with more than half of `v`'s letters. In the upper part, first find the deepest ancestor `a` of `v` that keeps more than half after removing `v`'s letters; then a child of `a` off that path may hold more than half, so follow its heavy path. Binary search both. The cost is the sum of distances to the median from all villages, minus the part that belongs to the other side.

## Writing The Solution

Read the input, call `cheapestTwo`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-post-offices-on-village-tr-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: finding the upper median with the removed letters still counted.

**Two offices on a tree are two medians separated by one edge.**
