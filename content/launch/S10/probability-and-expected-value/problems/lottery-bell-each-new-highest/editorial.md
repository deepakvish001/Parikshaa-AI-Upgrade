## Problem

**Find the expected number of bell rings, modulo 998244353.**

```text
Input   Output
3       831870296
3 1 2
```

With numbers 3, 1, 2 the bell rings for 3 always, for 2 when it comes before 3, and for 1 when it comes before both: 1 + 1/2 + 1/3 = 11/6.

## Understand The Problem

- A ring needs a number strictly larger than all before it.
- So each different number can ring at most once.
- All orders are equally likely.

> **Note:** The expected value of a count is the sum of the chances of its parts, even when the parts depend on each other.

## Coming Up With The Solution

### Example 1: a repeated top number

Take the numbers 6, 6, 4, 4, 1. Number 6 always rings: 2 of the 2 tickets that are at least 6. Number 4 rings with chance 2/4, and number 1 with chance 1/5. The sum is 17/10.

**Why this example?** It shows that copies of a number raise its chance of coming first.

### Brute force

Try all orders. With 100000 tickets there are far too many to even start.

### Optimal

Ask when number `v` rings. Only tickets with number at least `v` matter. The first of them must be a `v`. Each of them is equally likely to be first, so the chance is count of `v` divided by count of at least `v`. Sort from large to small and add one fraction per group, using modular inverses.

## Writing The Solution

Read the input, call `bellRings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lottery-bell-each-new-highest-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: treating the tickets as all different and adding 1 + 1/2 + ... + 1/n.

**Split the count into one yes or no question per value, then add the chances.**
