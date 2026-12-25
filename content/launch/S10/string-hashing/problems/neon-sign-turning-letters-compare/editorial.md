## Problem

**Answer whether two blocks of a changing sign are equal, equal after one common turn, or neither.**

```text
Input      Output
6 4        1
abcbcd     2
2 1 4 3    0
1 4 6 25
2 1 4 3
2 1 2 3
```

`abc` and `bcd` have the same steps 1, 1 but start with different letters, so 1. One turn later both read `abc`, so 2.

## Understand The Problem

- A turn moves every letter of a range forward in the alphabet.
- Answer 1 means the two blocks have the same shape.
- The comparison uses the sign as it is at that moment.

> **Note:** Adding a constant to a range of letters does not fit a normal hash, because `z` wraps to `a`.

## Coming Up With The Solution

### Example 1: one turn, two steps

Take `dddd`. The steps inside are 0, 0, 0. Turn positions 2 to 3 once: the sign is `deed`. Only the step into position 2 became 1 and the step into position 4 became 25.

**Why this example?** A long turn changes many letters but only the two steps at its ends.

### Brute force

Turn letters one by one and compare letter by letter. With 100000 wide events this is about 10 billion steps.

### Optimal

Let step i be letter i minus letter i-1, modulo 26. Two blocks have the same shape when the steps inside them, without the first one, are equal. A turn of l to r adds k to step l and removes k from step r+1. Keep each step times base^i in a Fenwick tree. A block hash is a difference of two prefix sums; multiply by the other start's power to align. If shapes match, a second Fenwick tree of plain steps gives the first letters: equal means 2, else 1.

## Writing The Solution

Read the input, call `signAnswers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:neon-sign-turning-letters-comp-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: hashing the step that enters a block, which depends on the letter outside it.

**If an operation changes a whole range in the same way, hash the differences.**
