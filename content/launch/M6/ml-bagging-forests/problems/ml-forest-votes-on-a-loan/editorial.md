## Problem

**For every loan, join the answers of all trees once by counting votes and once by the mean of the chances.**

```text
Input           Output
1               0 1 0.583333
3 2 2           1 1 0.666667
0.6000 0.4000
0.2000 0.8000
0.5500 0.4500
0.5000 0.5000
0.1000 0.9000
0.3000 0.7000
```

Two trees lean only a little to class 0 and one is nearly sure of class 1, so the votes say 0 while the mean, 0.583333, says 1.

## Understand The Problem

- The first axis is the tree, the second the loan, the third the class.
- A tree's vote is one class number; how sure it was is lost.
- All three kinds of ties go to the smallest class number.

> **Note:** The mean keeps how sure each tree is, so it also gives a usable chance. Votes are harder for one strange tree to upset.

## Coming Up With The Solution

### Example 1: a shop loan and five trees

Chances for "pays back" are 0.6, 0.6, 0.6, 0.1 and 0.1, the rest goes to "does not". Votes: 3 against 2, so "pays back". The mean is 2.0 / 5 = 0.4, so the mean says "does not".

**Why this example?** The two answers differ although no chance is strange, so it shows what a vote throws away.

### Brute force

Loop over loans, trees and classes and keep two lists of totals. This is right, but it takes one Python step for each of up to 100,000 numbers.

### Optimal

Work on whole axes. The largest place along the class axis gives a table of votes with one row per tree. Compare that table with every class number and add along the trees: these are the vote counts. The mean along the trees gives the second table. In both tables the first largest place wins the tie; for the means, use the small slack.

## Writing The Solution

Read the input, call `forest_votes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T n C) and the extra space is O(T n + n C).

Common mistake: Averaging the class numbers themselves. Classes are names, and the mean of class 0 and class 2 is not class 1.

**First choose then count, or first average then choose: the order changes the answer.**
