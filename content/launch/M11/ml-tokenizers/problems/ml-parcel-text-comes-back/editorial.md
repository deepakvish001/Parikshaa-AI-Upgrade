## Problem

**Repair the two functions so that every label comes back from its ids exactly as it was.**

```text
Input                         Output
1                             9 0 1 1 227 167 157 227 167 193
3                             7 82 97 109 32 32 2330 2366
3 82 97 109
1 32
2 106 105
7 82 97 109 32 32 2330 2366
```

`Ram` is listed, each blank is listed, and the two Hindi letters are not, so they become 6 byte ids. The way back joins them again.

## Understand The Problem

- A blank is a chunk like any other. Two blanks give two ids, or two byte ids.
- Only the whole chunk counts: `Ramu` does not hold the word `Ram`.
- The ids of bytes start after the words, at `v`.

> **Note:** Real tokenizers are tested in this way: turn text into ids and back, over many scripts, and compare. If one letter differs, a model trained on these ids never saw the true text.

## Coming Up With The Solution

### Example 1: a gift label

Take the list with only `To`, so `v` is 1, and the label `To é`. `To` is id 0. The blank is byte 32, id 33. The letter `é` is bytes 195 and 169, ids 196 and 170. Going back, the bytes 84, 111, 32, 195, 169 give the four letters again.

**Why this example?** It has a listed word, a blank that is not listed and a letter of two bytes, one for each fault.

### Brute force

Walk letter by letter, compare each chunk with all words and do the UTF-8 sums by hand. It is right, but with 1000 words every chunk costs 1000 comparisons.

### Optimal

There are three faults. `split()` without an argument throws away runs of blanks, so cut with a pattern that keeps each blank. `ord(ch) % 256` keeps only a part of a big code point, so use the real UTF-8 bytes. Turning bytes into text one at a time breaks letters of 2 to 4 bytes, so join everything first and decode once.

## Writing The Solution

Read the input, call `to_ids`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + letters in the words) and the extra space is O(n).

Common mistake: Repairing only the way back. If the ids have already lost a blank, nothing later can bring it back.

**What the ids do not hold, no decoder can return.**
