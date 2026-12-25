## Problem

**Find the fewest sticker sheets that spell the target word.**

```text
Input   Output
camp    2
4
cap
cup
mat
map
```

No single sheet holds c, a, m and p together. `cap` fills three letters and `map` fills the last one, so the answer is 2.

## Understand The Problem

- Every sheet kind can be bought again and again.
- A sticker fills one place only. A word with two equal letters needs two stickers.
- The answer is `-1` when some letter is on no sheet.

> **Note:** The target has at most 15 letters, so there are at most 32768 ways to have some of them filled. That small number is the clue.

## Coming Up With The Solution

### Example 1: two sheets of one kind

Take the word noon and one sheet kind `on`. The first sheet fills n and one o. The places still empty are the other o and the other n. The second sheet of the same kind fills both, so the answer is 2.

**Why this example?** The same kind is needed twice and each letter appears twice, so both rules show up at once.

### Brute force

Try every group of 1 sheet, then 2 sheets and so on, and check the letters. With 30 kinds and 15 sheets there are billions of groups.

### Optimal

Let bit `i` of a mask say that place `i` is filled. `best[0]` is 0. Take the masks in increasing order. For a mask, find the first empty place. Some sheet must fill it, so try only sheets that hold that letter. Walk the empty places and use each sticker of the sheet once. This gives a larger mask, which may get `best[mask] + 1`. The full mask holds the answer.

## Writing The Solution

Read the input, call `minSheets`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-fewest-sticker-sheets-run]]

The time complexity is O(2^m · n · (m + 26)), m is the length of target and the extra space is O(2^m).

Common mistake: buying the sheet that fills the most letters right now. It can leave two letters that no single sheet holds together.

**When the thing to cover is tiny, let a mask say what is already covered.**
