## Problem

**Keep units growing on ranges of houses and report the money for a range, each house at its own rate.**

```text
Input       Output
5 6         100
2 5 1 4 3   10
1 2 4 10    52
2 1 5       64
2 3 3
1 1 3 2
2 3 5
2 1 2
```

Every answer adds units times rate house by house, so equal units cost different money in different houses.

## Understand The Problem

- Rates are fixed for the whole run.
- An order raises the units, not the rupees; rupees depend on the rates.
- Totals reach about 10^15, so use 64-bit integers.

> **Note:** Both orders and questions can cover the whole street.

## Coming Up With The Solution

### Example 1: one order, two questions

Rates 3, 2, 5, 1 give R = 0, 3, 5, 10, 11. Order 4 units on houses 2..3. For houses 1..3 we have A = 4 and B = 4·3 = 12, so the bill is 4·10 − 12 = 28. For houses 1..4 the order is over: A = 0 and B = 12 − 4·10 = −28, so the bill stays 28.

**Why this example?** It shows that inside the order A is x, and after it the whole order is a constant.

### Brute force

Change every house of an order and add every house of a question. That is up to 10^10 steps.

### Optimal

Let R(i) be the sum of the first i rates. One order of x units on l..r adds to the bill of houses 1..i: nothing if i < l, x·R(i) − x·R(l−1) if i is inside, and the constant x·R(r) − x·R(l−1) if i > r. So write bill(1..i) = A(i)·R(i) − B(i). A gets x on l..r. B gets x·R(l−1) from l on, and minus x·R(r) from r+1 on. Both A and B are read with a prefix sum in a binary indexed tree of differences. The answer is bill(1..r) minus bill(1..l−1).

## Writing The Solution

Read the input, call `streetBills`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tariff-slab-street-bills-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: using i in place of R(i), which charges every house the same, or closing B at r instead of r+1.

**In range add with range sum, the position count can be replaced by any fixed weight.**
