## Problem

**For many words, decide whether each can be read, in order with gaps, on one long banner.**

```text
Input    Output
holika   YNYN
4
hoa
hop
lka
oz
```

In `holika`, the word `hoa` takes positions 0, 1 and 5, and `lka` takes 2, 4 and 5. The words `hop` and `oz` use letters that were never painted.

## Understand The Problem

- A word keeps its letters in order, but the banner letters you pick need not be next to each other.
- Every word starts afresh from the left end.
- The output is one string, one `Y` or `N` per word.

> **Note:** Taking the earliest fitting letter is always safe: it leaves the largest part of the banner for the letters still to come.

## Coming Up With The Solution

### Example 1: the banner abacab

The positions are `a`: 0, 2, 4; `b`: 1, 5; `c`: 3. For the word `bcb`, take the first `b` after -1, which is 1. Then the first `c` after 1, which is 3. Then the first `b` after 3, which is 5. The answer is `Y`. For `cc` there is no second `c`, so `N`.

**Why this example?** The word uses one letter twice, and each use needs its own position.

### Brute force

For every word, walk along the banner and tick off letters. With 30000 words and a banner of 100000 letters this is about 3 billion steps.

### Optimal

Read the banner once and store, for every letter, the list of its positions. The lists are sorted by themselves. For a word, remember the last position used, starting from -1. For each letter, binary search its list for the first position larger than that. If there is none, the answer is `N`.

## Writing The Solution

Read the input, call `hiddenWords`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-words-hidden-in-festiv-run]]

The time complexity is O(n + L log n), L is the total length of the words and the extra space is O(n).

Common mistake: searching for a position greater than or equal to the last one. Then one painted letter is used twice, and `ll` is wrongly accepted.

**When one text answers many questions, prepare the text once and let each question jump.**
