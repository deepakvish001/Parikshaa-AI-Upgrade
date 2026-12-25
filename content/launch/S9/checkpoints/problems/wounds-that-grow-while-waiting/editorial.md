## Problem

**Order the patients so that the last dressing ends as early as possible, when a later start makes a dressing longer.**

```text
Input   Output
4       36
5 1
3 0
2 2
4 4
```

The order 3, 4, 1, 2 ends at minutes 2, 14, 33 and 36. The patient whose wound does not grow goes last.

## Understand The Problem

- A dressing that starts at minute `T` ends at `T × (b + 1) + a`.
- A patient with `b = 0` costs the same whenever she is done, but delays the others, so she goes last.
- The remainder is taken only of the final smallest number.

> **Note:** The true numbers are far too big to compare. So the order must come from a rule, not from comparing finishing minutes.

## Coming Up With The Solution

### Example 1: a short job that should wait

Take patients with `a = 1, b = 0` and `a = 10, b = 3`. Short first gives `1`, then `1 × 4 + 10 = 14`. The other way gives `10`, then `11`. The longer dressing goes first.

**Why this example?** It shows that taking the shortest dressing first is wrong when wounds grow.

### Brute force

Try every order with exact big integers. This works for 7 or 8 patients only, since 50000 patients have far too many orders.

### Optimal

Let two neighbours `i` and `j` start at minute `T`. Order `i, j` ends at `T(b_i+1)(b_j+1) + a_i(b_j+1) + a_j`. The first part is the same for both orders, so `i` first is better when `a_i × b_j < a_j × b_i`. This compares the ratios `a / b`. Sort by it, then walk once with `now = now × (b + 1) + a`, modulo `1000000007`. An earlier end of the pair only helps the patients after it.

## Writing The Solution

Read the input, call `lastMinute`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:wounds-that-grow-while-waiting-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: comparing the two finishing minutes after taking the remainder, which loses their order.

**When the order is free, compare two neighbours and see what stays the same.**
