## Problem

**Check each line against its cited notes, find the smallest set that backs it, and score the citations.**

```text
Input         Output
1             1 1 0
6 4 3 80      0 2 0 2
5 3 2 0 4 1   0 -1
2 0 1         0.250000 0.333333
2 1 2
1 4
2 0 2
4 0 1 2 1
2 0 1
3 1 4 0
2 1 2
2 3 5
0
```

Line 0 needs 8 of its weight 10 and note 0 brings exactly 8. The word 1 stands twice in the line but counts once.

## Understand The Problem

- Backing looks at the union of the notes, never at a sum.
- The smallest set is chosen from all notes, not only the cited ones.
- Two copies of the same note are both useless if neither is enough alone.

> **Note:** Compare whole numbers, `100 · covered` with `need · weight`. A division could put a line just under its own bar.

## Coming Up With The Solution

### Example 1: the greedy trap

Words a, b, c, d weigh 5, 5, 4, 4 and all are needed. Note 0 has a and b, 10 in all; note 1 has a and c; note 2 has b and d. Taking the heaviest first gives note 0 and then both others: three notes. Notes 1 and 2 alone cover everything.

**Why this example?** The best first step is not part of the best set.

### Brute force

Go through the sets by size and build each union word by word. For 14 notes, 40 words and 60 lines that is up to 500 million steps.

### Optimal

There are only 16,384 sets of 14 notes. Write them as rows of 0 and 1, sorted by size and then by list of ids. The product with the notes' rows counts how often each word is covered; above 0 means covered. The product with the weights gives each set's cover. The first row that passes is the answer. The cited set, each note alone and each set without one note go through the same function.

## Writing The Solution

Read the input, call `check_answer`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r · 2^m · m · w) and the extra space is O(2^m · w).

Common mistake: Taking the heaviest note each time. It is often right, which makes the fault hard to see.

**Ask of every citation: is it enough alone, and would the line fall without it?**
