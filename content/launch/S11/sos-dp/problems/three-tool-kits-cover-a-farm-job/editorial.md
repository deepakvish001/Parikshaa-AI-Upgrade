## Problem

**For every job, count the trios of kits whose union holds all needed tools.**

```text
Input     Output
4 3 3     3 4 4
1 2 4 3
7 3 0
```

The four trios are (1,2,4), (1,2,3), (1,4,3) and (2,4,3), written as kit numbers. Only (1,2,3) lacks tool 2, so job 7 gets 3.

## Understand The Problem

- A number is a set of tools, and OR of numbers is the union.
- Three different kits are picked, without order.
- The count can reach about 3.6 times 10^13.

> **Note:** A union condition is hard to count directly, but "no kit of the trio has tool j" is easy, because it is a rule on each kit alone.

## Coming Up With The Solution

### Example 1: two tools and four kits

Kits are 1, 1, 2 and 0, and the job is 3. All trios: 4. Trios without tool 0 use kits 2 and 0: none. Trios without tool 1 use kits 1, 1 and 0: one. Trios without both use only kit 0: none. So 4 − 0 − 1 + 0 = 3.

**Why this example?** It has all four terms of the adding and subtracting.

### Brute force

Try all trios for every job. With 60000 kits there are 3.6 times 10^13 trios for one job alone.

### Optimal

Fix a set `t` of tools. A trio misses all of `t` only if each kit lies inside the complement of `t`. If `c` kits do, there are `C(c, 3)` such trios. Count `c` for every set with one pass per bit. A trio covers `r` if it misses no tool of `r`, so by inclusion and exclusion the answer is the sum of `(-1)^|t| · C(c, 3)` over all `t` inside `r`. That is again a sum over subsets, so one more pass per bit gives the answers for every `r`.

## Writing The Solution

Read the input, call `countTrios`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:three-tool-kits-cover-a-farm-j-run]]

The time complexity is O(n + 2^m · m + q) and the extra space is O(2^m).

Common mistake: keeping `c` in a 32-bit type while computing `c · (c − 1) · (c − 2)`, which overflows.

**Turn a condition on a union into conditions on single items, then sum over subsets.**
