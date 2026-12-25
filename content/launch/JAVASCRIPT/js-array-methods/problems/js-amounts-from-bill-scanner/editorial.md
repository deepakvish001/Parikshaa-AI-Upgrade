## Problem

**How do you pull the amounts out of scanned words and keep their line numbers?**

```text
Input         Output
2             1
120rs total   1 120
```

`120rs` starts with the digits 120 and stands on line 1. `total` has no digit at the start, so only one object is returned.

## Understand The Problem

- Only digits at the start of a word make an amount.
- `line` counts all words, also the skipped ones.

> **Note:** `0` is an amount, but JavaScript treats it as false.

## Coming Up With The Solution

### Example 1: a short page

Take the words `tea`, `0`, `8rs`. Mapping gives line 1 with `NaN`, line 2 with 0 and line 3 with 8. The filter removes only the `NaN` entry, so lines 2 and 3 remain with 0 and 8.

**Why this example?** it has a skipped word first and a zero.

### Brute force

Read each word character by character, join the leading digits and push an object if the joined text is not empty. It is correct and takes the same time, only with more lines.

### Optimal

`parseInt(word, 10)` already reads the leading digits and answers `NaN` when there are none. Call it from your own arrow function, because `map` hands its function three things: the item, the index and the whole array. The index gives the line number. Number first, then filter with `Number.isNaN`, so that skipped words still count.

## Writing The Solution

Read the input, call `readAmounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(n).

Common mistake: writing `words.map(parseInt)`, where the index of each word becomes the base used to read it.

**Before you pass a ready function to `map`, ask what it does with a second argument.**
