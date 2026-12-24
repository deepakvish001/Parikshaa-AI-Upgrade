## Problem

**Count the spells of at most K matches with a total between L and R.**

```text
Input         Output
5 3 1 3       7
2 -1 3 -2 1
```

With prefix totals 0, 2, 1, 4, 2, 3 and K = 3, the ends give 1, 1, 2, 1 and 2 fair spells, which makes 7.

## Understand The Problem

- A spell is made of neighbouring matches and has at most `K` of them.
- Both `L` and `R` are included.
- Goal differences can be negative.

> **Note:** Negative values mean a longer spell can have a smaller total, so two moving ends do not work.

## Coming Up With The Solution

### Example 1: a short season

Matches 1, -1, 2 with K = 2 and range 1 to 2. Spells of one: 1 and 2 fit. Spells of two: 1 - 1 = 0 does not fit, -1 + 2 = 1 fits. So the answer is 3.

**Why this example?** It shows the negative match that stops any shortcut with two pointers.

### Brute force

Extend a spell from every start up to K matches. With K near 100000 that is about five billion totals.

### Optimal

With `P[j]` as the total of the first `j` matches, the spell after `i` up to `j` totals `P[j] - P[i]`. It is fair when `P[i]` lies from `P[j] - R` to `P[j] - L`. Sort all prefix values and put counts in a Fenwick tree. Walk `j` forward: drop `P[j - K - 1]`, count the range, then add `P[j]`.

## Writing The Solution

Read the input, call `countSpells`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:short-spells-goal-difference-r-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: removing the old prefix one step early, or storing the answer in 32 bits.

**A limit on length is just a promise to remove old prefix sums.**
