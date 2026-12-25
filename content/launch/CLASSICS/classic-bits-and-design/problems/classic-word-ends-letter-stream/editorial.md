## Problem

**After each letter, report whether a code of the list ends there.**

```text
Input   Output
2       00101
up
ac
xupac
```

In `xupac`, the code `up` ends at the third letter and `ac` ends at the fifth, so the marks are `00101`.

## Understand The Problem

- A match must end at the current letter.
- It may start anywhere earlier, even inside an earlier match.
- Codes are at most 50 letters, so older letters never matter.

> **Note:** Only the recent past can matter, and it is read from new to old.

## Coming Up With The Solution

### Example 1: a short code inside a long one

Take codes `tar` and `a`, and the letters `star`. After `s` and `t` nothing ends. After `a` the code `a` ends. After `r` the code `tar` ends. The marks are `0011`.

**Why this example?** It shows that a hit does not end the search for later, overlapping codes.

### Brute force

After each letter, test all codes against the end of the text. With 20000 codes and 100000 letters this is 2 billion tests.

### Optimal

All codes must be compared from their last letter, so store them backwards in a trie. When a letter arrives, start at the root with that letter and move back through the received text. Stop with a hit at a node where a code ends. Stop with a miss when there is no child. The walk is at most 50 steps, whatever the number of codes.

## Writing The Solution

Read the input, call `streamHits`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-word-ends-letter-strea-run]]

The time complexity is O(total length + L · 50) and the extra space is O(total length).

Common mistake: keeping only one position in a forward trie and restarting on a mismatch, which misses a code that began inside the failed attempt.

**To match endings of a growing text, store the words reversed and read the text backwards.**
