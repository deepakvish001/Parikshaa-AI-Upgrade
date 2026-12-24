## Problem

**For each range, count the card numbers that appear exactly once.**

```text
Input         Output
6 3           2
5 7 5 5 9 7   1
1 2           1
1 6
3 5
```

In 5 7 5 5 9 7 card 5 comes three times and card 7 twice, so for the whole register only 9 counts.

## Understand The Problem

- `l` and `r` are positions in the register, not card numbers.
- A card that repeats in the range adds nothing.
- All questions are known before we start.

> **Note:** Because the questions are known, we can answer them in the order of their right end.

## Coming Up With The Solution

### Example 1: a short register

Register 2 8 2 2. After entry 1 the marks are 1. After entry 2: 1 1. Entry 3 is card 2 again: entry 1 becomes -1, so -1 1 1, and the range 1..3 sums to 1. Entry 4: entry 3 becomes -1, entry 1 returns to 0, so 0 1 -1 1, and the range 1..4 sums to 1.

**Why this example?** It shows the third copy, where the old -1 must be removed.

### Brute force

Count the cards inside each range. With 30000 questions of 30000 entries this is about 900 million steps.

### Optimal

Fix r. For each card look at its copies up to r. A range l..r holds it exactly once when l is after the second latest copy and not after the latest one. Marks +1 on the latest copy and -1 on the second latest give a range sum of exactly 1 in that case and 0 otherwise. When a new copy arrives, change the previous latest by -2, the one before it by +1, and add +1 at r. A Fenwick tree keeps the sums. Sort the questions by r.

## Writing The Solution

Read the input, call `onceOnly`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:library-readers-who-borrowed-o-run]]

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: forgetting to clear the third latest copy.

**Exactly once means the latest copy is inside and the one before it is outside.**
