## Problem

**Count, over all orders, how often a patient is strictly more severe than everyone before.**

```text
Input     Output
4         46
2 5 2 1
```

With severities 2, 5, 2, 1 there are 24 orders. The patient with 5 is always a new maximum when they come. A patient with 2 must come before the 5 and before the other 2, which happens in 8 orders.

## Understand The Problem

- `s[i]` is the severity of patient `i`.
- Equal severity does not rewrite the board.
- Patients with equal severity are still different people.

> **Note:** The answer is a count of orders, so it is taken modulo 1000000007.

## Coming Up With The Solution

### Example 1: two equal patients and a mild one

Take 4, 4, 1. The mild patient must come first of all three: 6/3 = 2 orders. Each patient with 4 must come before the other 4: 6/2 = 3 orders. The total is 2 + 3 + 3 = 8.

**Why this example?** It shows that the equal patient counts as a rival, although they are not strictly more severe.

### Brute force

Build every order and follow the board. Even 15 patients give more than a trillion orders, and here there can be 100000.

### Optimal

Count for each patient instead of for each order. Patient i rewrites the board exactly when they stand first among all patients with severity at least s[i]. Call their number g, counting patient i. Each of the g is equally likely to be first among them, so the good orders are n!/g. Sort by severity to find every g in one pass. Division modulo a prime is multiplication by the inverse, and the inverses of 1 to n can be built one from another.

## Writing The Solution

Read the input, call `totalRewrites`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:triage-board-rewrites-all-orde-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: using only the strictly more severe patients, or the position in the sorted list, when severities repeat.

**A count over all orders often becomes easy when you ask it for one item at a time.**
