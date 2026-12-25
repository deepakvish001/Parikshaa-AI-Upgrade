## Problem

**Count the lines of `n` agents in which exactly `m` neighbouring pairs are boss and direct report.**

```text
Input     Output
5 3       16
1 1 2 2
```

Only three sets of 3 links form paths, and they give 4, 4 and 8 lines.

## Understand The Problem

- A boss link is a tree edge, so there are `n - 1` of them.
- Links used by one line form simple paths, since each agent has only two neighbours.
- A path of two or more agents can stand in 2 directions.

> **Note:** All numbers are taken modulo `998244353`; subtraction can go below zero.

## Coming Up With The Solution

### Example 1: a star with three leaves

Take head 1 with agents 2, 3, 4. For one link there are 3 choices, each with 3 blocks: `3 · 3! · 2 = 36`. For two links there are 3 choices with 2 blocks: `3 · 2! · 2 = 12`. A line with two close pairs is counted twice in the first sum, so exactly one is `36 - 2 · 12 = 12`.

**Why this example?** It shows where the factor `C(j, m)` comes from.

### Brute force

Try all `n!` lines. It stops working near `n = 10`.

### Optimal

Glue the two ends of every chosen link. `j` links that form paths leave `n - j` blocks, so there are `(n - j)!` orders, times 2 for every path of two or more agents. Summed over all choices this is `f(j)`; a line with `t` close pairs is counted `C(t, j)` times in it, so exactly `m` is the sum of `(-1)^(j-m) C(j, m) f(j)`. For the sums, keep at each agent a table by number of links for degree 0, 1 and 2. A child is either cut off (then a path through it is finished and gets its 2) or linked, which needs child degree at most 1 and parent degree at most 1. Merging tables of subtree sizes costs `O(n^2)` in total.

## Writing The Solution

Read the input, call `countLines`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:standup-line-exactly-m-boss-re-run]]

The time complexity is O(n^2) and the extra space is O(n^2).

Common mistake: multiplying by 2 for every link and not once for every path.

**Count "these pairs are forced" first, then invert.**
