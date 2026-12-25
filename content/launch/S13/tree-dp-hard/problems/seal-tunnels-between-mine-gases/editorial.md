## Problem

**Seal tunnels at the least cost so that no two different gases can meet.**

```text
Input         Output
6             5
0 0 0 1 2 1
1 3
1 4
2 2
2 6
3 5
```

Chambers 2 and 5 keep gas 2, and the rest keeps gas 1. The tunnels 4-2 and 2-1 are sealed for 2 + 3 = 5.

## Understand The Problem

- Think of every chamber as holding one gas. A tunnel is sealed when its two ends differ.
- A chamber where gas leaks must hold that gas. The others choose.

> **Note:** The **saving** of a gas at a chamber is how much cheaper it is there than a gas that is nowhere below.

## Coming Up With The Solution

### Example 1: a lead that is cut

At a chamber, gas 1 saves 9 and gas 2 saves 5. The tunnel above costs 6. The parent can always seal it for 6, so no gas can be more than 6 ahead. The savings become 6 and 2.

**Why this example?** Gas 2 stays in the table, and it is still 4 behind. Higher up it may win.

### Brute force

With 40000 chambers there are 2^39999 sets of tunnels. Even a plain DP with every gas at every chamber needs 1.6 billion cells.

### Optimal

Add up the children's savings gas by gas. A free chamber takes the largest saving T; a leaking one takes its own gas's saving and then passes up only that gas, with saving w. At first count each child's largest passed saving as paid, then subtract what this chamber's gas saves. If T is above w, lower every saving by T - w, but not below 0. One offset for each table does this in O(1), and a saving is checked against 0 only when it is touched. Pour the smaller table into the larger one.

## Writing The Solution

Read the input, call `leastSealing`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:seal-tunnels-between-mine-gase-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: letting a saving go below 0. A gas that returns higher up starts again from 0.

**Send up how far each choice is ahead, never further than the edge's cost.**
