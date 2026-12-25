## Problem

**Which innings are quick, and whose names are those?**

```text
Input        Output
4 30         2
asha 45 30   asha
ravi 30 31   dev
dev 30 30
sonu 29 10
```

asha made 45 from 30 and dev made 30 from 30, so both pass. ravi is one run short of his balls, and sonu is one run short of the minimum.

## Understand The Problem

- Both tests must be true for the same innings.
- "At least" allows equality in both tests.
- The result holds names only, not whole records.

> **Note:** the order of the records is the order of the names, so nothing is sorted.

## Coming Up With The Solution

### Example 1: two innings at the edge

Take `min_runs = 20` and two records: tara with 20 runs from 20 balls, and om with 25 runs from 40. For tara, `20 >= 20` is true twice, so `tara` goes into the list. For om, the first test is true but `25 >= 40` is false, so om is left out. The result is `['tara']`.

**Why this example?** one innings sits exactly on both limits and the other passes only one test.

### Brute force

Make an empty list, loop over the records and `append` the name inside an `if`. It is just as fast, one pass, but it takes four lines and a list that is built step by step.

### Optimal

A list comprehension says what the new list contains. The part before `for` is what you keep, here `name`. The `for` unpacks every tuple into `name, runs, balls`. The `if` at the end decides which records take part. It reads as one sentence and leaves the input as it was.

## Writing The Solution

Read the input, call `quick_knocks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: writing `>` where the statement says "at least", which loses the innings that sit exactly on a limit.

**Keep what comes before `for`, filter with what comes after `if`.**
