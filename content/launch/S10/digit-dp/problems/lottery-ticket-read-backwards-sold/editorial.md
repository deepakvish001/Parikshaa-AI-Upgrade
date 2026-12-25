## Problem

**Count the w-digit tickets x with lo ≤ x ≤ hi whose backwards reading is also in that range.**

```text
Input   Output
1200    4
1399
```

A ticket from 1200 to 1399 starts with 1. Read backwards it starts with its last digit, so that digit is 1 too. The middle digits must be 2 or 3, which gives 4 tickets.

## Understand The Problem

- All tickets have the same width, so strings compare like numbers.
- The backwards number needs both comparisons, with lo and with hi.
- The answer can be huge, so use the modulus.

> **Note:** The reverse of a ticket takes its digits from the far end, which is why it can be checked while building.

## Coming Up With The Solution

### Example 1: two digits

Take lo = 15 and hi = 62. The ticket 27 is sold, but 72 is not, so it is unsafe. The ticket 34 gives 43, which is sold. When building 34, the digit 3 makes the reverse's last digit, and 4 then makes its first digit. The last digit added decides.

**Why this example?** It shows that a later digit of the ticket overrides the earlier comparison of the reverse.

### Brute force

Try every sold ticket and reverse it. With 5000 digits there is no hope.

### Optimal

Fill the ticket from left to right. For the ticket keep two flags: still equal to lo, still equal to hi. The digit placed at position i is also the digit of the reverse at position w-1-i. It is more significant than all digits of the reverse placed earlier. So if it is larger or smaller than the bound's digit there, it decides the comparison, and if it is equal the old state stays. At the end keep the states where the reverse is at least lo and at most hi. There are only 36 states per position.

## Writing The Solution

Read the input, call `countBothWays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lottery-ticket-read-backwards-run]]

The time complexity is O(w · 36 · 10) and the extra space is O(36).

Common mistake: letting the first differing digit decide the reverse, which is right only for the ticket itself.

**In the reversed number, the newest digit is the most important one.**
