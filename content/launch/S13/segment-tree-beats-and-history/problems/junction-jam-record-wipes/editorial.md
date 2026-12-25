## Problem

**After range changes and range wipes, find the largest number shown on a range of boards.**

```text
Input      Output
4 5        9
3 5 2 4    4
1 1 3 4
1 2 4 -6
3 1 4
2 2 3
3 2 4
```

Junction 2 reaches 9 and falls to 3, but its board keeps 9. After the wipe, boards 2 to 4 show 3, 0 and 4.

## Understand The Problem

- The score and the board are two different numbers. A fall changes only the score.
- A wipe does not write 0. It writes the present score.

> **Note:** The order of events matters. A rise before a wipe is forgotten, a rise after it is not.

## Coming Up With The Solution

### Example 1: three events wait at one block

A block of scores 2 and 5 gets `+6`, a wipe, then `-4`. The total is 2. Since the wipe, the running total was 6 at the wipe itself and then 2, so the peak is 6. The boards must show 8 and 11, and the scores 4 and 7.

**Why this example?** The peak that counts is the one at the moment of the wipe, neither 0 nor the last total.

### Brute force

Walk over the range in every event. With 50000 junctions and 25000 events this is about 1.25 billion steps.

### Optimal

Use a segment tree with the largest score and the largest board of each block. A waiting tag has three parts: `total`, `high` (the highest running total since the last wipe that waits, or since the tag was empty) and `wiped`. A node's board becomes `cur + high`. It is compared with the old board, or replaces it if `wiped` is set. When a new tag joins an old one, its peak starts from the old `total`. A new wipe throws the old `high` away.

## Writing The Solution

Read the input, call `jamRecords`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:junction-jam-record-wipes-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: joining tags in the wrong order, or keeping the old peak after a wipe. It shows only when both tags wait at the same node.

**Write a tag as a short list of events, and the joining rule follows from reading the list in order.**
