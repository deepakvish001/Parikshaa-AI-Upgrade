## Problem

**Repair a tool that reads the learning rate and momentum of a run from its logged weights and gradients.**

```text
Input   Output
1       0.10000000 0.50000000
3 1
1
0.8
0.3
0.25
2
4
-2
```

All three moves follow from the rate 0.1 and the momentum 0.5, so the misfit is zero there and nowhere else.

## Understand The Problem

- `W` has one row more than `G`: a step lies between two rows of weights.
- Every weight of every step gives one equation with the same two unknowns.
- The first step counts, with an old move of zero.

> **Note:** Velocity is never logged, but it need not be: the old move is the old velocity times minus the rate.

## Coming Up With The Solution

### Example 1: a two-step log

One weight goes 0, -1, -2.5 with the gradients 2 and 2. The first step gives the rate 1/2 = 0.5. The second says 1.5 = mu · 1 + 0.5 · 2, so mu is 0.5.

**Why this example?** Without the first step there is one equation for two unknowns, and the solver may pick any pair on a line.

### Brute force

Try many pairs and work out the misfit of each. A fine grid costs millions of passes over the log and still is not exact.

### Optimal

Write the rule for the moves alone: each is the old move times the momentum minus its own gradient times the rate. That is linear in both unknowns. Put the gradients (with a minus) in one column, the old moves in the other, zero before the first, and let least squares find the pair.

## Writing The Solution

Read the input, call `read_run`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T · m) and the extra space is O(T · m).

Common mistake: Pairing by position after cutting rows: once the first move is cut, the gradients must lose their first row, not their last.

**Before you trust a fit, write one equation out by hand and check whose numbers stand in it.**
