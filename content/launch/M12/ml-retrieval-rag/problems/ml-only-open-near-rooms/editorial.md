## Problem

**Search only the notes in the few rooms nearest to a question, and measure what was read and what was missed.**

```text
Input         Output
1             2 1 0 1
5 2 3 2 1 2   0 0 -1 -1
0 0           0.200000 0.250000
1 3
6 0
9 1
5 0
0 1
8 0
4 9
3 0
4 6
```

Note 4 at (5, 0) is the nearest to question (3, 0), but it lives in room 1. Only room 0 was opened, so the catch is 1 of 2.

## Understand The Problem

- The room is chosen by the note, not by the question: a near note may live elsewhere.
- An opened empty room uses up one of the `probe` choices.
- The catch is divided by `k`, also when fewer notes were given.

> **Note:** All gaps are whole numbers, so ties are real ties and no rounding is needed.

## Coming Up With The Solution

### Example 1: five notes on a line

Notes stand at 1, 2, 6, 7, 13 and rooms at 2 and 9, with `probe` 1 and `k` 2. Notes 1 and 2 live in room 0, the others in room 1. A question at 5 opens room 0 (gap 9 against 16). It is given the notes at 2 and 1, while the true ones are at 6 and 7. The catch is 0.

**Why this example?** Two of the five notes were read and none of the right ones was found. A border close to the question is the weak side of this search.

### Brute force

Keep a list for each room and loop over questions and notes. With 4000 notes, 300 questions and 16 numbers that is 19 million small steps for one case, and a test may hold 3 such cases: too slow in plain Python.

### Optimal

Write the gap as the two sums of squares minus twice the product; then one matrix product makes a whole table. A table of open rooms, read in the order of the notes' rooms, says which notes are read. Hide the others behind a huge gap and sort. A true note in an open room is always among the `k` given, so the catch only counts true notes with an open room.

## Writing The Solution

Read the input, call `near_rooms`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q · n · (d + log n) + n · r · d) and the extra space is O(q · n).

Common mistake: Filling the list with notes from closed rooms when fewer than `k` were read.

**Fewer rooms make it fast, and the catch tells you the price.**
