## Problem

**Split the papers into exam days so that the sum of the longest lengths is smallest.**

```text
Input   Output
3 1 3   8
3 5 4
1 2
```

Papers 1 and 2 cannot share a day. Paper 3 joins paper 2, and the rent is 5 + 3 = 8.

## Understand The Problem

- A day may hold at most `h` papers, and no clashing pair.
- The rent of a day is the longest paper on it, not the sum.
- There is no limit on the number of days.

> **Note:** The paper with the smallest number in a set must be on some day; only that day needs to be chosen.

## Coming Up With The Solution

### Example 1: two long papers and two halls

Take lengths 20, 2 and 19 with no clashes and h = 2. Putting 20 with 19 gives 20 + 2 = 22. Putting 20 with 2 gives 20 + 19 = 39. So the two long papers share a day.

**Why this example?** It shows that who shares a day matters even when the number of days is the same.

### Brute force

List every split of the papers into days. For 14 papers there are about 190 million splits.

### Optimal

First mark each set that may be one day, and its longest paper, both built from the set without its lowest bit. Then `dp[mask]` is the smallest `dp[mask ^ day] + rent[day]`, where `day` is an allowed subset of `mask` that contains its lowest paper. Looping over subsets costs about 3^n in total.

## Writing The Solution

Read the input, call `leastRent`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:exam-days-hall-rent-longest-run]]

The time complexity is O(3^n) and the extra space is O(2^n).

Common mistake: finding the fewest days first, as if colouring the clash pairs. A plan with more days can cost less.

**To split a set into groups, choose the group of its lowest item and solve the rest.**
