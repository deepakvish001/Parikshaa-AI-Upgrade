## Problem

**Find the longest list found in both orders in which sweet and salty dishes take turns.**

```text
Input    Output
aXbYcZ   4
XaYbcZ
```

In the first sample `aYcZ` can be read in both orders and changes kind at every step, so the answer is 4.

## Understand The Problem

- Capital letters are sweet and small letters are salty.
- The list must keep the order of both strings.
- Two neighbours in the list are always of different kinds.

> **Note:** Finding an ordinary common list and trimming it afterwards does not work.

## Coming Up With The Solution

### Example 1: two sweets in a row

Take `ABc` for both cooks. The common list `ABc` has A and B side by side, both sweet. `Ac` or `Bc` take turns and have length 2.

**Why this example?** It shows that the turn rule changes the answer, not just the order.

### Brute force

List every way to skip dishes from each order and compare. With 1000 dishes that is 2^1000 lists.

### Optimal

Keep two rows of the common subsequence table. `sweet[j]` is the best length ending in a sweet dish using the dishes read so far of `a` and the first j of `b`, and `salty[j]` the same for salty. Copy the old rows, take the better of the left neighbour, and on a matching letter add 1 to the diagonal value of the other kind: a sweet match extends `salty`, a salty match extends `sweet`. The answer is the larger of the two last values.

## Writing The Solution

Read the input, call `longestFeast`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:wedding-menu-sweet-salty-turns-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: extending the table of the same kind, or keeping only one number per cell.

**Put into the state whatever the next choice depends on.**
