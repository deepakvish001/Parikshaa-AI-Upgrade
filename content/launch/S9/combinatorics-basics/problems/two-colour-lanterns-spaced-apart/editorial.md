## Problem

**Count the ways to hang the red and yellow lanterns.**

```text
Input       Output
5 2 1 1 1   18
```

There are three colour words. RRY and YRR need an empty pole between the two reds and give 4 ways each. RYR needs none and gives 10. The total is 18.

## Understand The Problem

- Only two neighbours of one colour need empty poles.
- Between a red and a yellow there is no rule.
- Lanterns of one colour are identical, so a way is just the colour of each pole.

> **Note:** A lantern in between, of the other colour, ends the rule for that pair.

## Coming Up With The Solution

### Example 1: all of one colour

Take 7 poles, 3 reds, `p = 1`. Two pairs need 1 empty pole each, so 2 poles are reserved. The other 2 free poles go into 4 gaps: `C(5, 3) = 10` ways.

**Why this example?** It shows the gap part on its own, before two colours are mixed.

### Brute force

Try nothing, red or yellow on every pole. That is `3^n` fillings.

### Optimal

Write the colours in order. A block of equal colours of length L holds L - 1 pairs that need a gap. So with `x` red blocks there are `r - x` such red pairs, however long each block is. Blocks alternate, so the yellow count `z` is `x - 1`, `x` or `x + 1`. The red lanterns split into `x` blocks in `C(r-1, x-1)` ways, the yellow ones likewise. When `x = z` either colour may start. Remove `(r-x)·p + (y-z)·q` poles and share the free ones into `r + y + 1` gaps.

## Writing The Solution

Read the input, call `countRows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-colour-lanterns-spaced-apa-run]]

The time complexity is O(n + r) and the extra space is O(n).

Common mistake: forgetting the factor 2 when the block counts are equal.

**When only the number of blocks sets the cost, count words by blocks and then place the free space.**
