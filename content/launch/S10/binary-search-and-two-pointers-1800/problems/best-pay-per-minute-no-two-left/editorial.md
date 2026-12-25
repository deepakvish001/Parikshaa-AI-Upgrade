## Problem

**Find the best rupees per minute, in whole paise, when two neighbouring sacks are never both left.**

```text
Input    Output
3        380
10 1 9
2 5 3
```

Sacks 1 and 3 give 19 rupees in 5 minutes, so 380 paise a minute. Adding sack 2 gives 20 rupees in 10 minutes, only 200.

## Understand The Problem

- The rate is total rupees over total minutes, not the average of the sack rates.
- The rule forbids leaving two sacks next to each other.
- If rate `r` is possible, every smaller `r` is possible too.

> **Note:** Choosing sacks one by one by their own rate fails, because the rule can force a bad sack.

## Coming Up With The Solution

### Example 1: a forced sack

Sacks (rupees, minutes): (8, 1), (1, 9), (1, 1), (8, 1). At `r` = 300 the scores are 500, -2600, -200, 500. Leaving sack 2 forces sack 3: the total is 500 - 200 + 500 = 800, so 300 is possible.

**Why this example?** It shows the DP paying a small price to avoid a big one.

### Brute force

Try every allowed set of sacks. With 100000 sacks the number of sets is beyond any computer.

### Optimal

`100·W / T ≥ r` is the same as `sum of (100w − r·t) ≥ 0` over the chosen sacks. So binary search `r` from 0 to a million. For one `r`, walk the row with two values: the best total when the current sack is carried, and when it is left. A left sack can only follow a carried one. All numbers are whole, so no rounding error arises.

## Writing The Solution

Read the input, call `bestRate`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:best-pay-per-minute-no-two-lef-run]]

The time complexity is O(n log R), R = 100 · 10^4 and the extra space is O(1).

Common mistake: adding the scores in 32 bits, or taking a sack greedily in the check.

**A ratio question becomes a sum question once you guess the ratio.**
