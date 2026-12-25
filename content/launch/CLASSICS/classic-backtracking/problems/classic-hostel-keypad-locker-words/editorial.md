## Problem

**Print every word that the pressed keys can spell, in dictionary order.**

```text
Input   Output
23      ad
        ae
        af
        bd
        be
        bf
        cd
        ce
        cf
```

The first key can be a, b or c and the second d, e or f. Every pair is a word, so there are 9 words, starting with `ad`.

## Understand The Problem

- Each key gives exactly one letter, so every word is as long as `digits`.
- Keys 7 and 9 have four letters, all others three.
- Dictionary order means the first letter changes slowest.

> **Note:** The number of words is the product of the letter counts, at most 4 multiplied 8 times, which is 65536.

## Coming Up With The Solution

### Example 1: keys 4 and 5

Choose g for key 4, then try j, k and l for key 5: gj, gk, gl. Remove g, choose h: hj, hk, hl. Then i: ij, ik, il. Nine words, already sorted.

**Why this example?** It shows that the last letter changes fastest.

### Brute force

Number the words from 0 and decode each number into letters, one key at a time. It is correct, but the recursion is easier to write and to change.

### Optimal

Think of a tree. Level `i` picks the letter for key `i`. Go down the tree, keeping the letters on the path. At depth equal to the number of keys, the path is one word. On the way back, remove the last letter. Because each key's letters are tried in order, the words come out sorted.

## Writing The Solution

Read the input, call `keypadWords`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-hostel-keypad-locker-w-run]]

The time complexity is O(k · 4^k) and the extra space is O(k), not counting the output.

Common mistake: giving every key three letters, so keys 7 and 9 lose a letter and key 8 starts at the wrong place.

**Choose, go deeper, undo.**
