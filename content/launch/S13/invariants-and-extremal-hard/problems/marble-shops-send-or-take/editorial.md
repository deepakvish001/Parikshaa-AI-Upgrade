## Problem

**Choose sends and takes at shops of a tree, so that every shop gets the count it wants at the smallest cost.**

```text
Input       Output
5           11
1 2 2 3
1 3 1 1 2
0 1 0 3 4
1 4 3 1 2
```

The surpluses give counts 0, -1, -2, -3, -4 when shop 1 does nothing. Shift them by 2, and the cost is 2 + 4 + 0 + 1 + 4 = 11.

## Understand The Problem

- The order of moves does not matter. Only `f(v)`, sends minus takes, does.
- The total number of marbles never changes. So different sums mean `-1`.
- If every shop sends once, nothing changes.

> **Note:** Marbles may be owed on the way, so no order is ever blocked.

## Coming Up With The Solution

### Example 1: a line of three shops

Shops 1, 2, 3 stand in a line with 0, 0, 1 marbles, and shop 1 wants the one marble. Below each link the surplus is 1. So `f` is 0, 1, 2. Shift by 1 to get -1, 0, 1: shop 1 takes once and shop 3 sends once.

**Why this example?** One shop does nothing, though all three counts were different. The shift does that.

### Brute force

Search over all lists of counts. The number of lists grows without a limit, so it works for a few shops only.

### Optimal

Across the link from `v` to its parent, `f(v) - f(parent)` marbles go up. This must be the surplus of the subtree of `v`. One pass up gives surpluses, one pass down gives `f` with `f(1) = 0`. All solutions are `f` minus one constant. The sum of `cost * |f - constant|` is smallest at the weighted median.

## Writing The Solution

Read the input, call `cheapestMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:marble-shops-send-or-take-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: leaving shop 1 at zero moves, or using the plain median and forgetting the costs.

**When the state is fixed up to one constant, the median picks the constant.**
