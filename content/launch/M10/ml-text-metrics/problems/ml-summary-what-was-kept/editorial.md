## Problem

**Measure what a short text keeps of a reference, by runs of n words and by the longest list of words in the same order, and average over a batch.**

```text
Input                                  Output
1                                      0.375000 0.500000 0.388889 0.633333 0.833333 0.659420
2 2 2
5 bridge closed until friday evening
3 bridge closed friday
3 boats run again
3 again boats run
```

The two pairs have recalls 1/4 and 1/2 for runs, so the first number is 0.375. In order they are 3/5 and 2/3, with mean 0.633333.

## Understand The Problem

- Recall divides by the reference, precision by the summary.
- In the order part words may be skipped, but never read backwards.
- Every pair has the same weight in the mean, long or short.

> **Note:** A film score such as BLEU adds counts over the whole set before it divides. Here each pair is finished first and then averaged.

## Coming Up With The Solution

### Example 1: the morning ferry

Reference `rain stops the morning ferry`, summary `rain the ferry`, n = 2, beta 1. No two neighbours of the summary are neighbours in the reference, so the runs give 0. In order all three words are kept: R = 3/5, P = 1, F = 0.75.

**Why this example?** A good short line drops words in the middle, so it breaks runs and still keeps the order.

### Brute force

Fill the table of common lengths cell by cell. For 5000 by 5000 words that is 25 million steps in Python for one pair, and a batch holds several.

### Optimal

A cell needs the cell above, the cell before it, and the diagonal one plus 1 when the words are equal. The first and the last depend only on the row above, so one array step does them for the whole row. The cell before is then a running maximum along the row. Runs need only two dictionaries and the smaller counts.

## Writing The Solution

Read the input, call `summary_scores`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total words + sum of L^2) and the extra space is O(L).

Common mistake: Working out one F from the mean recall and the mean precision. The mean of the F values is another number.

**Count, divide by the right length, and average only at the very end.**
