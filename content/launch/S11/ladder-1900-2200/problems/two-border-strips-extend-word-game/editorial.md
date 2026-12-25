## Problem

**Count the pairs of stretches from which the weaver to move can force a win.**

```text
Input   Output
aab     8
ab
```

From the first strip, `a` has value 2, `aa` has 1 and `b`, `ab`, `aab` have 0. From the second, `a` has 1 and `b`, `ab` have 0. Equal pairs number 7 of 15.

## Understand The Problem

- `a` and `b` grow only at the right end.
- A word is counted once, however often it occurs.
- The answer can be above `10^18`.

> **Note:** The game is the sum of two separate games, so one win or lose flag for each word is not enough.

## Coming Up With The Solution

### Example 1: a tiny automaton

For the strip `ba`, the word `b` can grow to `ba`, which cannot grow. So `ba` and `a` have value 0, and `b` has value 1. Against the same strip, the pair `b`, `b` loses: whatever one does, the other copies it.

**Why this example?** It shows that two winning words can make a losing pair.

### Brute force

List all distinct stretches and pair them. One strip alone can have more than a billion, so it is impossible.

### Optimal

All words in one suffix automaton state end at the same places, so they have the same moves and the same Grundy value: the mex of the values of the next states. Fill the values from long states to short ones. A state holds `len - len(link)` words; add that to the count of its value. By the Sprague-Grundy rule a pair loses exactly when the two values are equal. So subtract, value by value, the product of the two counts from the product of the totals.

## Writing The Solution

Read the input, call `winningPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-border-strips-extend-word-run]]

The time complexity is O(26 (|A| + |B|)) and the extra space is O(26 (|A| + |B|)).

Common mistake: counting states instead of words, or using a 32-bit product.

**A sum of games needs Grundy values, and a suffix automaton groups the words that play alike.**
