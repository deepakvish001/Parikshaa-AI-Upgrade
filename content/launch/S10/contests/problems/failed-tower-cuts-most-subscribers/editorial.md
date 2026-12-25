## Problem

**Find the tower whose failure leaves the most subscribers without service.**

```text
Input             Output
6 6               2 60
5 10 20 30 40 5
100001
1 2
2 3
3 4
2 5
5 6
1 6
```

Tower 2 is the only way to the exchange for towers 3 and 4, so its failure costs 10 + 20 + 30 = 60. No other single failure costs more.

## Understand The Problem

- Service means a path to any fibre tower, not to a particular one.
- The failed tower's own subscribers always count.
- The totals can reach 3 * 10^9, so use 64 bits.

> **Note:** A fibre tower can fail too. Then the other fibre towers must do its job.

## Coming Up With The Solution

### Example 1: a loop that hangs under one tower

Tower 1 is fibre, tower 2 links to it, and towers 3, 4, 5 form a loop, with 3 linked to 2. If tower 3 fails, towers 4 and 5 are cut off, although they still link to each other. Their links lead only back to tower 3.

**Why this example?** A part can have many links of its own and still depend on one tower.

### Brute force

Remove each tower in turn and search from all fibre towers. That is 30000 searches over up to 80000 towers and links, far too slow.

### Optimal

Add one node for the exchange and join it to every fibre tower. Now a tower has service exactly when it can reach that node. Run a depth-first search from the exchange and keep for each tower its visit time `disc` and the earliest time `low` that its subtree reaches with one extra link. When tower `x` is removed, the subtree of a child `c` is cut off exactly when `low[c] ≥ disc[x]`. Add the subscribers of those subtrees to `s_x`. The exchange is never removed, so no special case for the start is needed.

## Writing The Solution

Read the input, call `worstTower`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:failed-tower-cuts-most-subscri-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: using `low[c] > disc[x]`, which is the test for a single link and not for a tower.

**Many sources become one source when you add a node joined to all of them.**
