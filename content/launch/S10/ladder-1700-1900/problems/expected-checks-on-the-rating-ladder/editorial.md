## Problem

**Find the expected number of checks to go from level `s` to level `t`.**

```text
Input     Output
4 3       34
100 0 0   8
50 0 50   30
50 50 0
20 80 0
0 4
1 3
2 4
```

The four levels cost 1, 3, 5 and 25 checks, and a query adds the costs of the levels it crosses.

## Understand The Problem

- A pilot moves up only one level at a time, so level `t` is reached through every level before it.
- A fall sends the pilot down, never past any level above.
- A check that changes nothing still counts.

> **Note:** The expected values are fractions, but every step only divides by a number up to 100.

## Coming Up With The Solution

### Example 1: two hard levels

Let level 0 have `a = 50`, and level 1 have `a = 25, b = 25`. Level 0 needs 2 checks. For level 1 write `E = 1 + 0.25 (2 + E) + 0.5 E`. The first part is this check, a step down costs 2 more and then E again, and a stay costs E again. So `0.25 E = 1.5` and `E = 6`. From 0 to 2 the answer is 8.

**Why this example?** It shows where the earlier level costs enter the next one.

### Brute force

Write one equation per level and solve the system for each query. That is cubic for every query and hopeless at 40000 levels.

### Optimal

Let `E_i` be the time from `i` to `i + 1`. After a step down you need `E_(i-1)` to return, after a fall you need `E_0 + … + E_(i-1)`. Moving the `E_i` terms to the left gives `a_i E_i = 100 + b_i E_(i-1) + c_i S_i`. Build it once, then each query is `S_t - S_s`.

## Writing The Solution

Read the input, call `expectedChecks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:expected-checks-on-the-rating-run]]

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: Restarting the computation at level `s`. A fall goes to level 0, not to `s`.

**Cut a long trip into single steps and each step's cost uses only the earlier ones.**
