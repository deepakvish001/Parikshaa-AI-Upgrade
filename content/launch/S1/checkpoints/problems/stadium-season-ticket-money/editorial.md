## Problem

**Find the ticket money of the whole season minus the ground costs.**

```text
Input           Output
5 200 50 6000   20000
```

One match sells 200 tickets at 50 rupees, which is 10000. The ground costs 6000, so 4000 is left. Five matches give 20000.

## Understand The Problem

- `m` is the number of matches.
- `s` seats are sold each match at `p` rupees.
- `c` is paid for every match, not once.

> **Note:** The answer can be below zero, and can also be far above two thousand million.

## Coming Up With The Solution

### Example 1: a small tournament

Take 4 matches, 30 seats, 100 rupees and a cost of 3500. A match brings 3000 and costs 3500, so it loses 500. Four matches lose 2000, and the program prints `-2000`.

**Why this example?** It shows a loss, so the minus sign is part of the answer.

### Brute force

Add the ticket money and take away the cost once for every match in a loop. It is correct and at most 1000 turns, but a single multiplication does the same.

### Optimal

Work out one match first: `s * p - c`. Then multiply by `m`. The largest value is near 1000 times 100000 times 10000, which is 10^12. A 32-bit integer cannot hold that, so in C++ and C use `long long` and in Java use `long`, for every number that takes part.

## Writing The Solution

Read the input, call `seasonMoney`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stadium-season-ticket-money-run]]

The time complexity is O(1) and the extra space is O(1).

Common mistake: using `int`, so that the product wraps around and prints a strange number. Another is to subtract the cost only once.

**Estimate the largest answer before choosing the type.**
