## Problem

**Fit two bells and their share to a heap where few kinds are known, for a given number of rounds, and score the heap.**

```text
Input                      Output
1                          0.500000 2.600000 2.240000 7.400000 2.240000 -11.883471
5 1 0.50
1.00 3.00 5.00 7.00 9.00
0 0 -1 1 1
```

The untagged coconut of 5 counts half in each kind, so both means move towards it, from 2 and 8 to 2.6 and 7.4.

## Understand The Problem

- The start uses tagged coconuts only; every round uses all of them.
- A tag is never doubted: it counts 1 in its kind and 0 in the other.
- The score uses the final numbers, after the last round.

> **Note:** Without the floor a bell can shrink onto one coconut, and the score would grow without end.

## Coming Up With The Solution

### Example 1: one untagged coconut near kind 1

Tags: 0 at weight 10, 1 at weight 14. Untagged: 13. The floor is 1, so both variances are 1 and the share is 0.5. The logs differ by (9 - 1) / 2 = 4, and the chance of kind 1 is 1 / (1 + exp(-4)) = 0.982. The new share is 1.982 / 3 = 0.661, and the mean of kind 1 is (14 + 0.982 · 13) / 1.982 = 13.505.

**Why this example?** One soft coconut is enough to see the share, a mean and the tags at work together.

### Brute force

Do each round with plain loops. With 20,000 coconuts and 100 rounds that is millions of logs and exponentials one by one, many times slower than arrays.

### Optimal

Keep a table with two rows, how much each coconut belongs to each kind. Tagged columns are fixed. For the others take the log of share times bell for both kinds and subtract the log of their sum before `exp`. Then counts, means and variances are weighted sums over the table.

## Writing The Solution

Read the input, call `fit_two_kinds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rounds · n) and the extra space is O(n).

Common mistake: Computing the bell values first. A coconut far from both gives 0 and 0, their ratio is not a number, and it spoils all five numbers.

**Sure ones count whole, doubtful ones count in parts, and the parts are worked out in logs.**
