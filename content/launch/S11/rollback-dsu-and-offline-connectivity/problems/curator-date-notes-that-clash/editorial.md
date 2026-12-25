## Problem

**Tell the year difference of two exhibits from the notes on the board, or say unknown or clash.**

```text
Input      Output
4 8        15
+ 1 2 10   clash
+ 2 3 5    unknown
? 1 3      -15
+ 1 3 20
? 3 1
? 4 1
- 3
? 3 1
```

The first question uses notes 1 and 2: 10 + 5 = 15. Note 3 asks for 20 between the same two, so the bundle clashes until it is removed.

## Understand The Problem

- A note works in both directions: forwards it adds `d`, backwards it subtracts.
- `unknown` comes before `clash`: exhibits in different bundles are unknown.
- A clash belongs to one bundle only.

> **Note:** All lines are known in advance, so each note has a known stretch of lines on which it is up.

## Coming Up With The Solution

### Example 1: a chain of three exhibits and one bad note

Pin 1 to 2 with 3, and 2 to 3 with 4. The year of 3 minus the year of 1 is 7. Pin 3 to 1 with 0: it needs the difference to be 0, so the bundle clashes. Take that note down and the answer is 7 again.

**Why this example?** It shows that a clash must disappear exactly when the note that caused it does.

### Brute force

For each question, walk the whole bundle and check its notes. With 17000 notes in one bundle and 17000 questions this is hundreds of millions of steps.

### Optimal

Build a segment tree over the line numbers and put each note on the nodes that cover its stretch. Walk the tree. On entering a node, join its notes in a union find that stores, for each child, its year minus its parent's year. Join the smaller group under the larger and never compress. If both ends already share a root, compare the stored difference with `d`; if it differs, add 1 to the root's clash count. A merge adds the child's count to the parent. On leaving the node, undo links and counts. A leaf that is a question reads the two roots.

## Writing The Solution

Read the input, call `dateNotes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:curator-date-notes-that-clash-run]]

The time complexity is O((q log q) log n) and the extra space is O(n + q log q).

Common mistake: keeping one clash flag for the board, forgetting to undo it, or storing years in 32 bits: sums pass 10 to the power 13.

**What a union find cannot store as a link, store as a count that can be undone.**
