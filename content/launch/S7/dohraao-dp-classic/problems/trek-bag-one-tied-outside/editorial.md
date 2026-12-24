## Problem

**Carry the most useful things, using the bag and at most one strap item.**

```text
Input    Output
4 10 4   23
6 10
4 7
5 8
3 6
```

The strap takes the 4 g thing, and the 6 g and 3 g things fit inside, giving 23.

## Understand The Problem

- The strap holds at most one thing, of at most `T` grams.
- The tied thing uses no weight of the bag.
- Using the strap is optional.

> **Note:** Which thing to tie cannot be decided before packing the rest.

## Coming Up With The Solution

### Example 1: a heavy but light-enough thing

Take W = 5, T = 8 and things (5, 6), (8, 9). The second cannot go inside. Tie it and put the first inside: 15.

**Why this example?** It shows that the strap helps most with something that would fill or overflow the bag.

### Brute force

Try every group of things and every strap choice. With 100 things that is 2^100 groups.

### Optimal

Keep two knapsack rows indexed by capacity: `free` with the strap unused and `tied` with the strap used. For each thing, first put it inside for the `tied` row, going from high capacity to low. Then, if it weighs at most T, tie it: `tied[c]` can take `free[c]` plus its value, where `free` is still the old row. Last, put it inside for `free`. The answer is the larger of the two rows at W.

## Writing The Solution

Read the input, call `bestUse`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:trek-bag-one-tied-outside-run]]

The time complexity is O(n · W) and the extra space is O(W).

Common mistake: updating `free` before using it for the strap, so one thing is counted twice.

**A one-time special power is one more layer in the table.**
