## Problem

**Pair red and green codes, always the largest XOR first, and add the brightness of all pairs.**

```text
Input   Output
3       19
5 1 2
3 6 4
```

The pair (1, 6) gives 7, then (5, 3) and (2, 4) give 6 each, so the total is 19.

## Understand The Problem

- Every diya is used exactly once.
- A pair is always one red and one green.
- The rule is fixed: it need not give the largest possible total.

> **Note:** Ties do not matter, because one red code has only one green code that gives a chosen XOR.

## Coming Up With The Solution

### Example 1: one high pair, then the leftovers

Take red 4, 5 and green 1, 2. All pairs differ at the bit of 4, so look at lower bits: red 4, 5 end in 00 and 01, green in 01 and 10. The pairs are 5, 6, 4 and 7. The rule takes 5 with 2, giving 7, and then 4 with 1, giving 5. The total is 12.

**Why this example?** The first choice removes a partner that the other diya also wanted.

### Brute force

Look at all free pairs each time. For 40000 diyas of each colour that is far more than a trillion checks.

### Optimal

A pair with a 1 at a high bit beats every pair with a 0 there. So on one red node and one green node, first match the branches that differ: (0,1) and (1,0). Only what is left can then match as (0,0) and (1,1). At the last bit the number of pairs is the smaller count. Each call returns how many pairs it made, and both counts go down by that. A call with a non-empty pair always uses up one side, so the work stays near 30 steps a diya.

## Writing The Solution

Read the input, call `pairTotal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:red-green-diya-brightest-first-run]]

The time complexity is O(30 · n) and the extra space is O(30 · n).

Common mistake: letting each red diya choose its best partner in input order.

**When pairs are taken largest XOR first, walk two trees together and try opposite branches before equal ones.**
