## Problem

**For each telegram, count the wiring plans in which the route numbers only go up.**

```text
Input   Output
4 4     8
1 2     11
1 3     15
1 4     8
2 3
```

With 4 offices and a telegram from 1 to 3, the direct wire is in 8 plans, and the route 1-2-3 is in 3 plans, so the answer is 11.

## Understand The Problem

- A plan is a tree on `n` labelled offices.
- Only offices with numbers strictly between `s` and `t` can lie on a rising route.
- Each telegram is counted on its own.

> **Note:** Choosing the set of middle offices fixes the route, because a rising order has only one arrangement.

## Coming Up With The Solution

### Example 1: five offices, telegram from 2 to 4

Take 5 offices and a telegram from 2 to 4. Only office 3 can be in the middle. With a direct wire the two route offices are roots of a forest: 2 x 5^2 = 50 plans. With the route 2-3-4 there are three roots: 3 x 5 = 15 plans. Together 65.

**Why this example?** There is one optional office, so both terms of the sum appear and can be checked.

### Brute force

Build every plan and follow each route. Ten offices already give 100 million plans, and here n can be a billion.

### Optimal

Let m = t - s - 1. If j of these offices are on the route, the route has j + 2 offices and j + 1 wires. Remove those wires: what stays is a forest whose roots are the route offices, and there are (j+2) n^(n-j-3) of them. So the answer is the sum of C(m,j) (j+2) n^(n-j-3). Split j+2 into 2 and j, use the binomial theorem on both parts, and the sum becomes n^(n-3-m) (n+1)^(m-1) (2n+2+m). Negative exponents are handled by reducing them modulo p - 1.

## Writing The Solution

Read the input, call `risingPlans`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:telegram-route-rising-station-run]]

The time complexity is O(q log n) and the extra space is O(q).

Common mistake: letting a negative exponent silently become 1, as a simple power loop does.

**Fix the path, hang the rest as a rooted forest, and let the binomial theorem close the sum.**
