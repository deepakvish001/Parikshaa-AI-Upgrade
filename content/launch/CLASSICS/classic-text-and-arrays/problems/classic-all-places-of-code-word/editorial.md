## Problem

**List every position where the word begins inside the tape.**

```text
Input       Output
abcabxabc   2
abc         1 7
```

The word abc fits at position 1 and at position 7, while the try at position 4 breaks on x.

## Understand The Problem

- Positions are counted from 1.
- Overlapping copies all count.
- If there are none, print only 0.

> **Note:** The tape is read only once if you never step back on it.

## Coming Up With The Solution

### Example 1: a fall back that keeps part of the match

Search for aab in aaab. After aa the next letter is a, not b. The longest start of aa that is also its end is a, so keep 1 matched letter and add the new a, giving 2. Then b completes the word, which starts at position 2.

**Why this example?** Restarting from zero would lose the copy that begins in the middle of the failed one.

### Brute force

Compare the word at every position. With both lengths large this is billions of letter checks.

### Optimal

First find for every start of the word the longest shorter start that is also its end; this is the prefix function `pi`. Then walk the tape with `j`, the number of matched letters. While the next letter does not fit, set `j = pi[j-1]`. If it fits, add 1. When `j` reaches the word length, record the start and again set `j = pi[j-1]` so that overlaps survive. `j` rises at most once per letter, so all the falls together are at most n. An interviewer may ask next for a rolling hash, or for many words at once.

## Writing The Solution

Read the input, call `patternStarts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-all-places-of-code-wor-run]]

The time complexity is O(n + m) and the extra space is O(m).

Common mistake: setting `j = 0` after a match or a mismatch. It loses overlapping and partly matched copies.

**Never move back on the text; only shorten the match.**
