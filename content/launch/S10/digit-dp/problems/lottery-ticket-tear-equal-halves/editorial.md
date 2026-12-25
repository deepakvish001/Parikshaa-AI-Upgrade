## Problem

**Count the numbers from lo to hi that can be cut into two sides with equal digit sum.**

```text
Input   Output
10 50   4
```

From 10 to 50 only the numbers with two equal digits work, and those are 11, 22, 33 and 44.

## Understand The Problem

- Only digits and their sums matter, not the number itself.
- A ticket with several good cuts counts once.
- Half of the total is at most 81.

> **Note:** The total must be even, so we can write it as 2h.

## Coming Up With The Solution

### Example 1: a short range of two-digit tickets

Take the ticket 2035. The total is 10, so h is 5. The running sums are 2, 2, 5, 10. The sum reaches 5 after the third digit, so 203 | 5 is a good cut.

**Why this example?** It shows that only the running sum matters, not the place of the cut.

### Brute force

Try every number and every cut. The range can hold 10^18 numbers, so this is far too slow.

### Optimal

Fix h, the sum of each side. A number is tearable for this h if its total is 2h and its running sum equals h at some place. Digits are never negative, so the running sum only grows and a flag is enough. Count the free endings in two tables: endings with a given sum, and endings that still have to reach the cut and then add h more. Walk along the digits of N, add up over all h from 1 to 81.

## Writing The Solution

Read the input, call `tearable`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lottery-ticket-tear-equal-halv-run]]

The time complexity is O(81 · 19 · 81 · 10) and the extra space is O(19 · 81).

Common mistake: adding one count for every good cut, so 10010 is counted more than once.

**When a condition asks for a cut with equal halves, fix the total first.**
