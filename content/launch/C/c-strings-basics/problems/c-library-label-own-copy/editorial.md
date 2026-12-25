## Problem

**How do you copy at most `width` characters of a string and still leave a proper string behind?**

```text
Input        Output
2            [HIST] 4 5
4 HIST-204   [SCI] 0 4
3 SCI
```

`HIST-204` has eight characters and only four are allowed, so the label is `HIST`, four are lost, and five bytes change. `SCI` has three characters and the width is three, so nothing is lost.

## Understand The Problem

- `width` limits the characters, not the end mark: the end mark is one byte extra.
- The changed bytes are always the copied characters plus one.

> **Note:** a width of `0` still writes one byte, the end mark.

## Coming Up With The Solution

### Example 1: a short word in a wide label

Take `dst` full of `#`, the word `GK` and width `5`. The loop copies `G` and `K`, then sees `'\0'` in the source and stops with `i = 2`. It writes `dst[2] = '\0'`. Three bytes changed, and the other `#` stay as they were.

**Why this example?** the source ends before the width does, which is where many copies go wrong.

### Brute force

Loop over all `width` positions and test inside whether the source has already ended. It works but it is easy to write into bytes that should stay untouched.

### Optimal

Loop while `i < width` and `src[i] != '\0'`, copying one character. When the loop stops, `i` is the number of characters copied, so `dst[i] = '\0'` closes the label. Then count from `src + i` to its end mark for the lost characters. Both loops read the source once.

## Writing The Solution

Read the input, call `copyLabel`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: writing the end mark at `dst[width]`; for a short code this leaves `#` characters inside the label.

**A string copy is finished only when its end mark is written.**
