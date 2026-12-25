## Problem

**Find the expected sum of the squared crates of all patches that the frost leaves.**

```text
Input    Output
2 2      499122234
3 1
2 5
100 50
0 100
```

Only the tree with 1 crate is open. The money is 81 or 34, each with chance one half, so the mean is `115 / 2`.

## Understand The Problem

- A patch is a group of living trees linked by sides.
- A patch pays the square of its sum, so the order in which it grows does not matter.
- Chances multiply, because the trees do not change each other.

> **Note:** A patch can end in the middle of the orchard. Its square must be added at that moment.

## Coming Up With The Solution

### Example 1: two arms and one tree between them

Take one row with crates 2, 1, 4 and chances 100, 50, 100. After the first tree the group has x = 2. If the middle tree lives, x becomes 3, and the last tree makes it 7: 49 rupees. If it dies, the group with 2 leaves and pays 4, and the last tree pays 16. The mean is `69 / 2`.

**Why this example?** It shows both events: a group that grows and a group that leaves the border.

### Brute force

Try all sets of living trees. With 240 trees there are `2^240` sets.

### Optimal

Decide the trees row by row. Only the last `c` trees can touch later ones, so the state is which of them live and which are in one group. For a state, carry `table[a][b]`: the expected product of the sums of groups `a` and `b`, counted only over the cases with this state. Group 0 stands for the number 1. A new tree with `w` crates adds `w` times row 0 to its group. A join adds the rows and columns of the two groups. When a group leaves the border, add `table[a][a]` to the answer.

## Writing The Solution

Read the input, call `expectedIncome`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:frost-orchard-patch-square-pri-run]]

The time complexity is O(r · c · S · g^2), S ≤ 161 border states, g ≤ 4 groups and the extra space is O(S · g^2).

Common mistake: carrying only the squares. When two groups join you also need twice their product.

**When a value is too big for the state, carry its expected products beside the state.**
