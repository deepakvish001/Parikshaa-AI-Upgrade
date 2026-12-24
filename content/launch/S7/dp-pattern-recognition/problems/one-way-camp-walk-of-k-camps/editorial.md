## Problem

**Choose `k` camps connected to the base and walk them with the best points minus distance.**

```text
Input      Output
4 3        12
5 4 6 10
1 3
1 1
2 4
```

The chain base, 2, 4 gives 19 points for 7 steps of distance, which is 12.

## Understand The Problem

- The chosen camps must be connected to the base, because you walk to them.
- A path is walked twice if you return over it, once if you stay beyond it.
- The number of camps is exact.

> **Note:** The value can be negative when k forces you to walk to poor camps.

## Coming Up With The Solution

### Example 1: a fork with two leaves

From the base, leaves lie at distance 2 and 6. To see all three camps, go to the near leaf and back, then to the far one. The distance is 2 + 2 + 6 = 10. The other order costs 14.

**Why this example?** It shows that you should end at the far side, which saves that path once.

### Brute force

Try every set of k camps, check that it is connected, and end at its deepest camp. The number of sets is exponential.

### Optimal

For a camp and a size keep two numbers. Closed: the best value of a walk in its subtree that returns to it. Open: the best value of a walk that may end below it. Start with its own points for size 1. To add a child, split the size between them. Closed plus closed costs the path twice. For open, either the earlier part is open and the child closed, costing twice, or the earlier part is closed and the child open, costing once. The answer is the open value of the base for size k.

## Writing The Solution

Read the input, call `bestTrek`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-way-camp-walk-of-k-camps-run]]

The time complexity is O(n · k) and the extra space is O(n · k).

Common mistake: letting both sides stay open. A walk can end in only one place.

**When a walk may end anywhere in a tree, keep a returning value and a not-returning value.**
