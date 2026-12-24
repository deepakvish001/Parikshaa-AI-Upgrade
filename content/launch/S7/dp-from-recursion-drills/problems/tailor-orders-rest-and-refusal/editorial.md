## Problem

**Decide for every free day whether to accept, so that pay minus penalties is as large as possible.**

```text
Input   Output
4       9
5 1 2
4 3 0
6 2 1
3 4 0
```

Refusing order 1 costs 1 and opens the way to earn 4 and 6, which gives 9.

## Understand The Problem

- `rest_i` counts the days after day i that are lost to the work.
- A penalty is paid only when she is free and says no.
- The balance can be below zero.

> **Note:** State: a free day i. Transition: accept and jump, or refuse and step. Base case: after day n the value is 0.

## Coming Up With The Solution

### Example 1: three orders

Take orders (8, 1, 2), (5, 1, 0) and (6, 1, 0). best of day 3 is max(6, −1) = 6. Day 2 is max(5 + 6, 6 − 1) = 11. Day 1 is max(8 + 0, 11 − 1) = 10.

**Why this example?** The first order pays the most, yet refusing it is better because it blocks two later orders.

### Brute force

Recurse from day 1 with both choices. The same free day is reached by many paths and solved again each time, about 2 to the power n work in the worst case.

### Optimal

What Noor can earn from a free day does not depend on how she got there. So store best[i]. It needs only entries of later days, so fill from n down to 1. Cap the jump at the end of the season. Each day costs constant time.

## Writing The Solution

Read the input, call `bestBalance`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tailor-orders-rest-and-refusal-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: charging penalties for orders that arrive while she is busy, or filling the table forward when it needs later days.

**When the choice looks ahead, fill the table from the back.**
