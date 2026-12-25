## Problem

**Keep n - 1 roads that connect all villages and give the largest total grant.**

```text
Input   Output
4 5     17
1 2 8
2 3 6
1 3 7
3 4 2
2 4 1
```

Grant 8 joins villages 1 and 2, and grant 7 adds village 3. Grant 6 would close a loop. Grant 2 adds village 4. The total is 8 + 7 + 2 = 17.

## Understand The Problem

- Kept roads with no spare one form a tree on all `n` villages.
- The roads of the input already connect everything, so an answer always exists.
- With one village the answer is `0`.

> **Note:** The total can pass 2^31, so use a 64-bit type.

## Coming Up With The Solution

### Example 1: a loop of big grants

Take roads 1-2 grant 10, 2-3 grant 9, 1-3 grant 8 and 3-4 grant 3. Keep 10 and 9. Skip 8, because 1 and 3 are already connected through 2. Keep 3. The total is 22, while the three biggest numbers add to 27 and leave village 4 alone.

**Why this example?** It shows that the biggest numbers alone can give an answer that breaks the rule.

### Brute force

Start at village 1 and repeatedly scan all roads for the biggest grant leading to a new village. That is O(n · m), about 1.6 billion checks at the limits.

### Optimal

Split the villages into any two sides. The road with the largest grant across the split can always be kept: if a best plan uses a smaller crossing road instead, swap them and the total does not drop. So sort from large to small and keep every road that joins two different groups, using a disjoint set.

## Writing The Solution

Read the input, call `bestGrant`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:keep-roads-largest-grant-run]]

The time complexity is O(m log m) and the extra space is O(n + m).

Common mistake: adding the `n - 1` biggest grants without looking at loops.

**The cheapest-tree greedy also finds the richest tree; only the sort order turns around.**
