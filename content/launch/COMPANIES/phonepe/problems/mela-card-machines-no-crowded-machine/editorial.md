## Problem

**Pick stalls with at most one picked neighbour each, earning the most with the fewest machines.**

```text
Input         Output
6             24 4
4 9 4 7 7 1
1 2 2 1 5
```

Stalls 2, 4, 5 and 6 earn 24 with 4 machines. Stall 1 cannot be added, because stall 2 would then have two machine neighbours and jam. No safe choice earns more.

## Understand The Problem

- The paths form a tree, and `parent[i]` is always smaller than `i`.
- A machine may have one neighbouring machine, never two.
- Among equal totals the fewer machines win, so stalls worth 0 stay empty.

> **Note:** Parents have smaller numbers, so walking from stall n down to stall 1 finishes every child before its parent.

## Coming Up With The Solution

### Example 1: a line of three

Take a line of stalls worth 4, 6 and 5. All three would jam the middle one. Stalls 2 and 3 give 11, stalls 1 and 3 give 9, and stalls 1 and 2 give 10. So the answer is 11 with 2 machines.

**Why this example?** It shows that neighbours can both be chosen, so the usual rule of never taking two neighbours is wrong here.

### Brute force

Try all sets of stalls and throw away the jamming ones. There are 2 to the power n sets, hopeless for 100000 stalls.

### Optimal

For each stall keep three results: no machine, machine with no chosen child, machine with one chosen child. Without a machine, each child gives its best of the three. With a machine, every child gives its no-machine result. To get one chosen child, add the largest gain `alone - off` over the children. A parent may only pair with a child that has no chosen child. Store each result as (total, minus machines) and take the maximum.

## Writing The Solution

Read the input, call `placeMachines`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mela-card-machines-no-crowded-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: pairing a stall with a child that is already paired. That makes a chain of three, and the middle machine jams.

**In tree DP, the state must say what the node still allows its parent to do.**
