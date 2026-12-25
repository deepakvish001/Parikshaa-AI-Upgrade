## Problem

**List every different balanced note that needs the fewest deleted brackets.**

```text
Input    Output
()a)()   2
         ()a()
         (a)()
```

`()a)()` has one `)` too many. Removing it at either of two places gives a balanced note, and removing the last `)` does not.

## Understand The Problem

- Letters are never deleted.
- The number of deleted brackets must be the smallest possible.
- The same text made in two ways is printed once.

> **Note:** The smallest number of deletions can be found in one pass, before any search.

## Coming Up With The Solution

### Example 1: one closing bracket in front

Take `)q(` with one letter. The first `)` has no partner and the last `(` has none, so we delete one of each and get `q`.

**Why this example?** The counts of `(` and `)` are equal here, yet two brackets must go. Comparing totals is not enough.

### Brute force

Try every set of 0 deletions, then 1, and so on, and check each. With 30 forced deletions among 30 brackets this checks about a billion sets.

### Optimal

Walk the note once, keeping a count of unmatched `(`. A `)` with no partner adds to the `)` that must go. What remains open at the end must go too. Now backtrack: keep or delete each bracket, but only up to these counts, and never keep a `)` when nothing is open. Cut a branch when the rest cannot supply the deletions or close the open brackets. A run of equal brackets is one choice, the number to delete, so the same note is not rebuilt again and again. A set removes what repeats remain.

## Writing The Solution

Read the input, call `balancedNotes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-trim-fewest-score-brac-run]]

The time complexity is O(answers · n) in usual cases, at most O(2^b · n) and the extra space is O(answers · n).

Common mistake: comparing only the totals of `(` and `)`. A `)` before its `(` still needs deleting.

**Count what must be removed first, then search only for that exact number.**
