## Problem

**Count the downward walks whose letters spell a word of the list.**

```text
Input     Output
5 3       4
1 2 2 1
aggf
ag
g
ag
```

The word `ag` is read from hut 1 to huts 3 and 4. The word `g` is read on the last trail to each of those huts.

## Understand The Problem

- A walk goes only away from the gate.
- Each walk is one pair of start and end huts.
- Repeated words are one word.

> **Note:** A letter belongs to the trail, so hut 1 has no letter.

## Coming Up With The Solution

### Example 1: a short line with two words

Take trails `c`, `a`, `t` in a line from hut 1 to hut 4, with words `at` and `cat`. From hut 4 climb up: `t`, then `a` gives `at`, then `c` gives `cat`. Two walks end at hut 4 and no other hut matches, so the answer is 2.

**Why this example?** One climb finds two words that end at the same hut.

### Brute force

Try each word at each hut. With thousands of words and 100000 huts this is up to a billion checks.

### Optimal

Every walk is found from its end hut by climbing. The letters appear in reverse order, so build a trie of reversed words and mark the nodes where a word ends. Climb while the trie has the next letter and add 1 at each marked node. A climb is at most 20 steps.

## Writing The Solution

Read the input, call `countWarnings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:forest-trail-letters-spell-war-run]]

The time complexity is O(n · 20 + total length) and the extra space is O(26 · total length).

Common mistake: stopping at the first word found, which misses longer words.

**When paths only go down, read them from the bottom and reverse the words.**
