## Problem

**How do you build a long line piece by piece in a small buffer and still know its full length?**

```text
Input                     Output
1                         20 [07 Asha: Pune>Nashik] full
40 7 2 Asha Pune Nashik
```

`07 Asha: Pune>Nashik` has 20 characters. The buffer has 40 bytes, so the whole line is stored and the word is `full`.

## Understand The Problem

- `size` counts the `'\0'`, so at most `size - 1` characters are stored.
- The returned number does not depend on `size`.

> **Note:** `full` means that the returned length is smaller than `size`.

## Coming Up With The Solution

### Example 1: a cut in the middle

Take `size` 9, seat 4, name `Om`, stops `Goa` and `Puri`. The first call writes `04 Om:` and returns 6, leaving room 3. The next piece ` Goa` wants 4 characters: two of them and the `'\0'` fit, and the call returns 4, so the length is 10. Now no room is left. The piece `>Puri` is only counted, and the length becomes 15.

**Why this example?** the printed text stops inside a stop, while the number covers the whole line.

### Brute force

Join everything in a large buffer with `strcat` and copy the start into `out`. The answer is right, but each `strcat` walks to the end of the line first. With 400000 stops that is far too slow.

### Optimal

Keep `need`, the length of the line so far. While `need < size`, pass `out + need` and the room `size - need`. Otherwise pass `NULL` and 0. Add the return of `snprintf` to `need` every time. Never compute `size - need` as an unsigned number when it could be negative: it becomes huge and the next call writes past the buffer.

## Writing The Solution

Read the input, call `route_line`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(length) and the extra space is O(1).

Common mistake: returning `strlen(out)`, which forgets what was cut.

**`snprintf` tells you what it needed, not only what it did.**
