## Problem

**Find the `k` words whose share in one shop is largest compared with their share in all other shops.**

```text
Input         Output
1             2 3 1.386294 0 0.916291
3 4 0 1 2 1
4 1 0 3
1 2 1 0
0 2 2 0
```

Word 0 is the most common word of the shop, but word 3 never comes elsewhere, so its score ln(4) is higher than ln(2.5).

## Understand The Problem

- Score 0 means the same share here and elsewhere; below 0 the word is rarer here.
- Shares are compared, not counts, so a small shop and a big one can be put side by side.
- `least` keeps out words that were said only once by chance.

> **Note:** Without `s` a word that is missing elsewhere would need a division by 0.

## Coming Up With The Solution

### Example 1: two small shops

Three words, `s = 1`. Here the counts are 5, 1, 0 and elsewhere 2, 2, 5. The sums below are 6 + 3 = 9 and 9 + 3 = 12. Word 0: (6 / 9) / (3 / 12) = 2.67, score 0.98. Word 1: (2 / 9) / (3 / 12) = 0.89, score -0.12. Word 2: (1 / 9) / (6 / 12) = 0.22, score -1.50.

**Why this example?** The sums are different here, so you see that they really matter.

### Brute force

For each word walk over all shops, then search for the best word again and again. With 5000 words and `k` = 5000 that is 25 million comparisons in plain Python.

### Optimal

Take the column sums and subtract the row of this shop: that is the count elsewhere. Then both shares and the log work on whole arrays. Choose the words with at least `least` counts and sort them by falling rounded score, then by number.

## Writing The Solution

Read the input, call `stand_out`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · V + V log V) and the extra space is O(V).

Common mistake: Adding `s` on top but not `s` times `V` below. The shares then do not add up to 1, and every score is off by the same amount, so the order looks right and hides the fault.

**A typical word is not the one said most, but the one said more here than anywhere else.**
