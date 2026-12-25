## Problem

**Replace each word of the note by the shortest code that begins it.**

```text
Input                        Output
3                            par pin for par
par parcel pin
4
parcels pinned for partner
```

`parcels` begins with `par` and with `parcel`, and the shorter `par` wins. `pinned` becomes `pin`. No code begins `for`, so it stays. `partner` becomes `par`.

## Understand The Problem

- A code fits only at the start of a word, never in the middle.
- When several codes fit, the shortest is used, wherever it is in the list.
- A code longer than the word can never fit it.

> **Note:** The codes may come in any order, so the first fitting code in the list is not always the answer.

## Coming Up With The Solution

### Example 1: a walk that stops early

Take the codes `dal` and `da`, and the word `dalda`. In the tree the path is `d`, then `a`. The node after `a` is marked, because `da` is a code. So we stop there and answer `da`. We never reach `l`. Now take the word `dosa`. After `d` there is no child `o`, so `dosa` stays.

**Why this example?** It shows both ways a walk can end: at a mark, or at a missing child.

### Brute force

For every word, try every code and keep the shortest one that fits. With 10000 codes and 50000 words this is 500 million tries, which is too slow.

### Optimal

Only the beginnings of a word matter. Put all codes in a trie: a tree where each edge is one letter and a mark shows where a code ends. Walk the word from the root, one letter at a time. The first mark you meet is the shortest code, because shorter codes are higher in the tree. A missing child means no longer code can fit either.

## Writing The Solution

Read the input, call `shortenWords`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-post-office-short-code-run]]

The time complexity is O(total length of codes and words) and the extra space is O(total length of codes).

Common mistake: cutting the word at the point where the walk fails. Walking some letters is not enough; a code must end there.

**The first end mark on the path of a word is its shortest listed beginning.**
