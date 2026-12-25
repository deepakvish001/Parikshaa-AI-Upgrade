## Problem

**Find the expected number of draws until every school has appeared.**

```text
Input   Output
2       332748120
2 1
```

In sample 1 the single ticket decides: the stop is after 2, 2 or 3 draws, so 7/3.

## Understand The Problem

- Tickets are not put back.
- The drawing stops at the first moment when no school is missing.
- All tickets are different even inside one school.

> **Note:** The stop time is the maximum of the first times of the schools.

## Coming Up With The Solution

### Example 1: two schools with one ticket and three tickets

N = 4. The first ticket of a group of s tickets is at 5/(s+1). For sizes 1, 3 and 4 that gives 5/2, 5/4 and 1. The maximum is 5/2 + 5/4 − 1 = 11/4.

**Why this example?** It shows the rule: add single schools, subtract pairs, and so on.

### Brute force

Follow the number of tickets left per school. The states multiply and explode.

### Optimal

For any numbers, the maximum is the sum over non-empty subsets of (−1)^(size+1) times the minimum. It holds for expected values too. The minimum for a set of schools with s tickets is the first of s marked tickets among N, on average (N+1)/(s+1), since the N−s others split into s+1 equal gaps. So only s matters. The coefficient f[s] of the product of (1 − x^c) is the signed count of subsets with s tickets. Build it like a 0/1 knapsack and sum.

## Writing The Solution

Read the input, call `expectedDraws`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fair-lottery-until-every-schoo-run]]

The time complexity is O(n · N), N the number of tickets and the extra space is O(N).

Common mistake: filling the knapsack from small sizes up, which takes one school many times.

**Time to see all groups is a maximum; turn it into minimums.**
