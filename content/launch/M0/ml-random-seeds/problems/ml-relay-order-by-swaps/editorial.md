## Problem

**Settle the places from the last one down, each time swapping in one of the runners who are still open.**

```text
Input          Output
2              5 3 7 9
4              12 11
7 3 9 5
0.5 0.0 0.75
2
11 12
0.25
```

The places 3, 2 and 1 get the parts 2, 0 and 1. The line goes 7 3 5 9, then 5 3 7 9, and the last step moves nobody.

## Understand The Problem

- Place `i` can take any runner from places 0 to `i`, so its own runner may stay.
- The number of parts gets smaller by one at each step, because one more place is settled.
- The input line must stay as it was, so work on a copy.

> **Note:** "Fair" means that every order has the same chance. For 3 runners there are 3 · 2 = 6 ways to fall into parts, and each gives a different one of the 6 orders.

## Coming Up With The Solution

### Example 1: three runners

The line is 4, 5, 6 and the numbers are 0.5 and 0.25. Place 2 has 3 parts: 0.5 · 3 = 1.5, so part 1. The line is now 4, 6, 5. Place 1 has 2 parts: 0.25 · 2 = 0.5, so part 0. The final order is 6, 4, 5.

**Why this example?** The number of parts changes from 3 to 2, which is the whole point.

### Brute force

Look for the part by walking through them and build a new line after every swap. For 40,000 runners that is about a billion steps.

### Optimal

Multiplying `u` by the number of parts counts how many parts lie before it, so the whole part of the product is `j` at once. A swap touches only two places. Each runner is handled once.

## Writing The Solution

Read the input, call `relay_order`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Cutting into `n` parts at every step. For 3 runners that gives 3 · 3 = 9 equal ways for 6 orders. Since 9 cannot be shared equally among 6, some orders come more often.

**Choose only among the places that are still open, and count the place itself too.**
