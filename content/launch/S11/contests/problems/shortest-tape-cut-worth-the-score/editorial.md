## Problem

**Find the shortest piece of the tape whose word occurrences are worth at least K.**

```text
Input     Output
3 9       4 3
ab 4
b 1
ca 3
xabcabx
```

The cut `bcab` collects 9, while no cut of three letters reaches 9.

## Understand The Problem

- A place counts only when the whole word lies inside the cut.
- The same word counts once for each place.
- The worth never drops when the cut grows, so two pointers work.

> **Note:** The whole difficulty is what to subtract when the left end moves.

## Coming Up With The Solution

### Example 1: a short tape with one word

Words `ab` (value 2), tape `abab`, K = 4. The right end reaches letter 4 with worth 4. Dropping letter 1 loses 2, so it stays. The answer is length 4 at start 1.

**Why this example?** It shows that the left letter is dropped only when the worth survives it.

### Brute force

Try every start and grow the end, checking every word at every step. It is cubic and fails at 100000 letters.

### Optimal

Gain at the right end: keep the Aho-Corasick state of the window (the longest suffix that is a word prefix) and add the sum along its fail chain. After the left end moves, one fail step repairs that state if it is now longer than the window. Loss at the left end: build an automaton on reversed words, read the tape backwards, and at position `left` climb its fail tree until the depth is at most the window size. The sum at that node is exactly the value of the words starting at `left` and fitting inside.

## Writing The Solution

Read the input, call `shortestCut`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shortest-tape-cut-worth-the-sc-run]]

The time complexity is O((n + total) · log total) and the extra space is O(total · log total).

Common mistake: subtracting every word that starts at `left`, even those that reach past the right end.

**Words ending at a letter need one automaton; words starting at a letter need the mirrored one.**
