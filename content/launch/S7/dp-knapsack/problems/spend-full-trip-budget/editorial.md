## Problem

**Pick places whose costs add up to exactly `B` with the largest total joy.**

```text
Input   Output
4 9     30
8 100
4 10
5 20
9 25
```

Places 2 and 3 spend exactly 9 and give 30 points. Place 1 alone costs only 8, so it is not allowed by itself.

## Understand The Problem

- Each place is picked once or not at all.
- The total cost must equal `B`; less is not enough.
- If no set works, print -1.

> **Note:** Leaving money is forbidden, so a table that means "at most this much" would give wrong answers.

## Coming Up With The Solution

### Example 1: costs 2, 3 and 4 with a budget of 7

Take places (2, 6), (3, 5) and (4, 7). Only amount 0 is possible at first. After place 1, amounts 0 and 2 work. After place 2, amounts 3 and 5 also work. After place 3, amount 7 = 3 + 4 gets joy 12, and amount 6 = 2 + 4 gets 13.

**Why this example?** Amount 6 has more joy than amount 7, yet it may not be the answer.

### Brute force

Try all sets of places and check which cost exactly `B`. For 100 places that is about 10^30 sets.

### Optimal

Let `best[s]` be the largest joy when exactly `s` rupees are spent. Start with `best[0] = 0` and all others impossible. For a place of cost `c` and joy `j`, walk `s` from `B` down to `c` and keep the larger of `best[s]` and `best[s - c] + j`. An impossible value plus `j` stays negative, so it never turns into a real answer.

## Writing The Solution

Read the input, call `bestJoy`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:spend-full-trip-budget-run]]

The time complexity is O(n · B) and the extra space is O(B).

Common mistake: filling the whole table with 0 at the start. That silently allows unspent money.

**Exactly full means only amount 0 starts as possible.**
