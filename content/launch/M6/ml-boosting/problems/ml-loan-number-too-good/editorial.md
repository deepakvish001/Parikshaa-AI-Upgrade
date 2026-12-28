## Problem

**Give each old loan the missed share of its trade as it was known on the morning of that loan.**

```text
Input             Output
1                 0.500000 0.250000 0.250000 0.500000 0.166667 0.500000
6 3 0.2500 2.00   0.583333 0.125000 0.250000
4 9 4 4 9 4
3 1 1 3 2 5
1 0 1 0 0 1
4 9 5
```

The two loans of trade 4 on day 3 both see only the missed loan of day 1, so both get 0.5, though one was missed and one paid.

## Understand The Problem

- `day` decides what is known; the order of the rows says nothing.
- Loans of the same trade and day always get the same code.
- A trade without history gets exactly `prior`.

> **Note:** With a trade seen once, the starter gives a high code to a missed loan and a low one to a paid loan. The model just reads the answer back.

## Coming Up With The Solution

### Example 1: one rare trade

Prior 0.2, a = 1. A weaver's only loan was missed. The starter says (1 + 0.2) / 2 = 0.6; a paid one would give 0.1. The honest code is 0.2 in both cases.

**Why this example?** One loan is enough to see that the code must not depend on its own answer.

### Brute force

For each loan, walk through the register and count loans of the same trade with a smaller day. That is 1.6 billion steps for 40,000 loans.

### Optimal

Sort by trade, then by day. The running sum up to the first loan of a (trade, day) group, minus the sum at the start of the trade, holds exactly the known answers. All loans of the group read that one place. New loans use the whole sums.

## Writing The Solution

Read the input, call `trade_codes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n + q) and the extra space is O(n).

Common mistake: Subtracting only the loan's own answer. Its neighbours of the same morning are then still inside.

**A training row may know only what was known at its time.**
