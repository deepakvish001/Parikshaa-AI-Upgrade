## Problem

**For each pair find the first note that settles whether the two bags share a belt, and what it settles.**

```text
Input   Output
5 3 3   3 O
1 2 O   3 S
3 4 S   -1
1 3 O
1 4
2 4
1 5
```

Note 1 puts 1 and 2 opposite, note 2 puts 3 and 4 together, and note 3 puts 1 and 3 opposite. Only after note 3 do bags 1 and 4 have a link, and they are opposite.

## Understand The Problem

- Two bags are settled when a chain of used notes connects them.
- A used note joins two different groups, so the used notes never form a cycle.
- On a chain, the letter is `O` when it has an odd number of `O` steps.

> **Note:** An ignored note changes nothing, even when it contradicts.

## Coming Up With The Solution

### Example 1: a pair that meets early

Notes: 1 and 2 opposite, 3 and 4 same, 2 and 3 same. Bags 1 and 2 are settled at note 1, with `O`, and stay so. Bags 1 and 4 need note 3: the chain 1, 2, 3, 4 has one `O`, so the answer is note 3, `O`.

**Why this example?** The group grows later, but that does not change the answer for bags 1 and 2.

### Brute force

Replay the notes for every question and repaint groups. That is about `q · m` steps at least, about a billion here.

### Optimal

Keep a union-find forest. Join the smaller group under the larger root and never compress paths, so the depth stays at most `log n`. The link gets the note number and a flip bit, chosen so that the note is true. Links higher up are always newer. The first moment x and y are connected is the largest number on the tree path between them. Climb from the end whose link is older until both ends meet, and add up the flips.

## Writing The Solution

Read the input, call `firstKnown`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:first-note-that-settles-two-ba-run]]

The time complexity is O((m + q) log n) and the extra space is O(n).

Common mistake: compressing paths, which loses the times, or putting the note's letter directly on the roots.

**If you need the history of a union-find, keep the tree: union by size alone keeps it shallow.**
