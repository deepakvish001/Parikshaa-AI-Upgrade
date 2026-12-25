## Problem

**Add or draw charge over ranges with limits 0 and C, and report the lowest and highest charge of a range.**

```text
Input      Output
4 6 10     2 9
2 7 9 4    2 7
2 1 4      0 5
1 1 4 5
1 2 3 -8
2 1 3
1 1 4 -4
2 1 4
```

From 2 7 9 4 with C = 10, adding 5 gives 7 10 10 9. Drawing 8 from the middle gives 7 2 2 9, so the check says 2 7. Drawing 4 everywhere gives 3 0 0 5.

## Understand The Problem

- Limits act after every message, not only at the end.
- Lost units never come back.
- One check returns two numbers.

> **Note:** Adding up the changes and clipping once is wrong.

## Coming Up With The Solution

### Example 1: one battery

C = 10 and charge 4. Add 9: 10, not 13. Draw 5: 5. A single total of +4 would give 8.

**Why this example?** It shows that the order of messages matters once a limit is hit.

### Brute force

Apply each message to every battery in its range, about 1 billion steps.

### Optimal

Every message on a battery is f(y) = clip(y + a, b, c), and doing two of them gives the same form. To add a new rule (a2, 0, C) over a tag, set a = a + a2, b = clip(b + a2) and c = clip(c + a2). Such a function never reorders values, so the node's min and max go through it directly. A lazy tree then does both operations in O(log n).

## Writing The Solution

Read the input, call `bankLevels`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:battery-bank-charge-within-lim-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: keeping only the latest limits. The old floor and ceiling must be shifted and cut too.

**Lazy tags work whenever two updates can be combined into one update of the same kind.**
