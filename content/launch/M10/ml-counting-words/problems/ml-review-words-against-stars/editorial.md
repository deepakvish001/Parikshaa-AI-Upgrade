## Problem

**Find the `k` words whose presence is most strongly tied to the happy mark, with their score and side.**

```text
Input         Output
1             0 6.000000 1
6 4 2         2 3.000000 -1
1 1 1 0 0 0
1110
1101
1100
0111
0110
0110
```

Word 0 splits the six reviews perfectly and gets 6, the largest score possible with 6 reviews; word 2 comes next with 3.

## Understand The Problem

- Presence counts, not the number of uses.
- A word that points to unhappy reviews can score as high as one that points to happy ones; only the side differs.
- A word that every review has tells nothing, so its score is 0.

> **Note:** The score grows with the number of reviews. Compare words inside one set, not across two sets of different size.

## Coming Up With The Solution

### Example 1: the word "late"

Of 10 reviews 5 are happy. "late" is in 1 happy and 4 unhappy ones: a = 1, b = 4, c = 4, d = 1. Here ad - bc = -15, and 10 · 225 / (5 · 5 · 5 · 5) = 3.6. The side is -1.

**Why this example?** All four boxes matter here: the reviews without the word say as much as those with it.

### Brute force

Walk over all reviews for every word, fill four boxes and add four fractions. That is right, but in Python it is one slow step for each of 500,000 cells.

### Optimal

The gap between real and expected count is |ad - bc| / n in every box. Adding the four fractions gives `n (ad - bc)^2` over the product of the totals. The product of `happy` and the presence table gives `a` for all words, and the totals give the rest. The sign of ad - bc is the side. A stable sort of the negated scores keeps smaller numbers first.

## Writing The Solution

Read the input, call `telling_words`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · V + V log V) and the extra space is O(n · V).

Common mistake: Comparing `a` with `b` for the side. With 90 happy and 10 unhappy reviews, almost every word is in more happy ones; shares must be compared.

**Two totals and one box fix the whole table, so one matrix product scores the whole vocabulary.**
