## Problem

**Count a word in the text of the last macro, which is too long to write out.**

```text
Input   Output
6       2
L a
L b
C 1 2
C 3 3
C 4 2
C 5 4
aba
```

Macro 3 is `ab`, macro 4 is `abab`, macro 5 is `ababb` and macro 6 is `ababbabab`, where `aba` appears twice.

## Understand The Problem

- A macro is a letter or two earlier macros in order.
- The page length can double with every macro, up to about 2^999.
- Appearances may overlap and may cross the join of two macros.

> **Note:** Only the count is taken modulo 1000000007; states are small numbers.

## Coming Up With The Solution

### Example 1: a page that doubles

With `a`, `aa`, `aaaa` and the word `aa`: the letters give 0, `aa` gives 1, and `aaaa` gives 1 + 1 from its halves plus 1 at the join, 3 in all.

**Why this example?** The join adds matches that neither half has on its own.

### Brute force

Writing the page and searching it is impossible after about 30 doublings.

### Optimal

KMP reads left to right and remembers only the matched length, from 0 to `m`. So a macro acts like a function: from entering state `s` it leaves in state `end[s]` and completes `found[s]` words. For a letter, both come from the KMP automaton. For `C i j`, enter `i` in `s`, then enter `j` in the state `i` left: `end[s] = end_j[end_i[s]]`, and the counts add. Each macro costs `O(m)`, and the answer is `found` of macro `q` from state 0.

## Writing The Solution

Read the input, call `countInPage`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:typist-macro-page-word-count-run]]

The time complexity is O(q·m + 26·m) and the extra space is O(q·m).

Common mistake: adding the counts of the two parts only, or assuming at most one match crosses a join.

**A block of text is a function on automaton states, and functions can be composed without the text.**
