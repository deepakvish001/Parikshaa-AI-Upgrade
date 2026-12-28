## Problem

**Join two ranked lists into one by adding a share for each place, and return the best `k` notes.**

```text
Input                            Output
1                                3
5 2 4 3                          1 0.400000000
1.00 2.00                        2 0.333333333
7.000 0.000 3.000 9.000 0.000    3 0.200000000
0.100 0.800 0.500 -0.200 0.500
```

With `depth` 2 each librarian names two notes. Note 1 leads the sense list, which weighs 2, and 2 / 5 is more than any other share.

## Understand The Problem

- Only places matter. A word score of 500 or 5 gives the same share when it is the best.
- A note with word score 0 is not in the word list at all.
- A larger `c` makes the first places more alike, so being in both lists counts for more.

> **Note:** The cut at `depth` comes before joining. A note at place `depth + 1` gets nothing, however near its score was.

## Coming Up With The Solution

### Example 1: three notes, both weights 1

Take `c` = 2 and `depth` 2. The word list is 0, 1 and the sense list 2, 1. Notes 0 and 2 get 1 / 3 each. Note 1 gets 1 / 4 + 1 / 4 = 1 / 2 and comes first; then 0, then 2.

**Why this example?** Note 1 was never first, yet it wins because both librarians named it. That is the reason for joining.

### Brute force

Look up every note in both lists by searching from the start. With 20,000 notes and lists of 1000 that is about 40 million steps in plain Python.

### Optimal

Turn it round: do not ask each note for its place, let each place find its note. The sorted note numbers are an index into one score array, and the shares `w / (c + 1)`, `w / (c + 2)` and so on are added there in one step. A second array marks who is listed. Sort only the marked notes by falling score and rising number.

## Writing The Solution

Read the input, call `one_list`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Sorting the zero word scores to the end but leaving them in the list. They then get a share for matching nothing.

**Scores stay at home, places travel.**
