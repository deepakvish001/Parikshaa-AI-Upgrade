## Problem

**Say which of two houses ranks higher under the school's rule.**

```text
Input         Output
4             RED
3 0 0 2 9 9   BLUE
2 4 0 2 1 5   RED
2 2 2 2 1 3   TIE
1 1 1 1 1 1
```

Red wins day 1 on golds. Day 2 goes to Blue on the total, 8 against 6. Day 3 goes to Red on silvers. Day 4 is a tie.

## Understand The Problem

- Golds come first, however many other medals the other house has.
- The total counts all three kinds.
- Bronze is never compared on its own.

> **Note:** This order is not the usual one, so read the second rule with care.

## Coming Up With The Solution

### Example 1: equal golds and equal totals

Red has 1 gold, 4 silver, 2 bronze. Blue has 1 gold, 3 silver, 3 bronze. Golds are both 1. Totals are both 7. Silvers are 4 against 3, so Red is ahead.

**Why this example?** It reaches the last rule, so each earlier step must have been done right.

### Brute force

Write a long chain of `if` statements for every rule. It runs fast enough, but it is long and easy to get wrong.

### Optimal

Each house becomes a key of three numbers: gold, total, silver. The house whose key is larger at the first place where they differ is ahead. If no place differs, it is a tie. With counts up to 10^9 the total can reach 3·10^9, so keep it in a 64-bit type. Each day costs a few steps.

## Writing The Solution

Read the input, call `whoLeads`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-houses-medal-table-run]]

The time complexity is O(1) for each day and the extra space is O(1).

Common mistake: adding the total in a 32-bit `int`. It overflows and turns a large house into a negative one.

**A list of tie breaks is one key compared from left to right.**
