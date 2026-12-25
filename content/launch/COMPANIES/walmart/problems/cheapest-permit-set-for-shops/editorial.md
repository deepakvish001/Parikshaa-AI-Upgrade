## Problem

**Find the smallest sum of permit fees with which at least need shops can be reached from town 1.**

```text
Input     Output
3 3 1 1   3
3
1 3 8
1 2 2
2 3 1
```

Town 3 is the only shop. The direct road costs 8, while the two roads through town 2 need permits 1 and 0, which cost 3 together.

## Understand The Problem

- `mask` lists the permits a road asks for; all of them must be owned.
- A permit is paid once, so the fee is the OR of the sets you use.
- Only `need` shops out of the list must be reachable.

> **Note:** Owning more permits never closes a road, so the set of working answers only grows as permits are added.

## Coming Up With The Solution

### Example 1: one dear permit against several cheap ones

Suppose one road to the shop needs permit 4, fee 16, and a longer way needs permits 0, 1, 2 and 3, fee 15. Trying to drop bit 4 first succeeds, because the long way still works. After that no other bit can go, so the fee is 15.

**Why this example?** It shows why the biggest bit must be decided first.

### Brute force

Try permit sets 0, 1, 2 and so on and search the graph for each. That can be a million searches over 60000 roads, far too slow. A shortest path that keeps one set per town is also wrong, because a set that is smaller now may be worse later.

### Optimal

`2^b` is bigger than all smaller fees together. So the answer must avoid bit 19 if any working set avoids it. Start with all bits, and for each bit from high to low remove it if at least `need` shops stay reachable using only roads whose mask fits. Each check is one graph search.

## Writing The Solution

Read the input, call `minPermitFee`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cheapest-permit-set-for-shops-run]]

The time complexity is O(20 · (n + m)) and the extra space is O(n + m).

Common mistake: running Dijkstra with OR as the distance. Sets are not ordered that way: two paths can each be best for different future roads.

**When the cost is a mask and more is always allowed, decide the bits from the top.**
