## Problem

**Find the likeliest number that obeys the rule, the log of its chance, and its part among all numbers that obey it.**

```text
Input                       Output
1                           21 -1.272966 0.608696
2 3 0
1 1
0 0.6 0.4 0 0 0 0 0 0 0
0 0.7 0.2 0 0 0.1 0 0 0 0
```

The likeliest digits 1 and 1 break the rule. Of 12, 15 and 21 the last has chance 0.28 out of 0.46.

## Understand The Problem

- A digit with chance 0 can never be used.
- The number keeps its leading zeros and always has `n` digits.
- Sureness compares only possible numbers, so it can be high when the plain chance is tiny.

> **Note:** The same table guides a language model that must write valid dates or codes: the state is what the rule still needs, and not the whole text so far.

## Coming Up With The Solution

### Example 1: two places, m = 2

Weights 1 and 1, remainder 0. Place 1 has 4 at 0.6 and 5 at 0.4, place 2 has 3 at 0.9 and 8 at 0.1. From place 2 on, remainder 1 is best with 0.9 and remainder 0 with 0.1. Digit 4 needs remainder 0: 0.06. Digit 5 needs 1: 0.36. The number is 53, with sureness 0.36 / 0.42 = 0.857.

**Why this example?** The unlikely first digit wins because it lets the second place keep its good digit.

### Brute force

Write out all numbers. With 10 digits a place, 12 places already mean a million million numbers, and here there may be 200.

### Optimal

Only the remainder of the chosen part matters for the rest. From the last place back, store the best log chance for each remainder; a digit shifts the table round by weight times digit. Then walk forward and take the smallest digit that keeps the best value. A second table with log-sums gives the total of all possible numbers.

## Writing The Solution

Read the input, call `read_roll`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(10 · n · m) and the extra space is O(n · m).

Common mistake: Multiplying plain chances. A chance of 0.001 at 200 places is far below the smallest number a computer can hold.

**Remember the remainder, not the number.**
