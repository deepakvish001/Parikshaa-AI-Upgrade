## Problem

**After every key, give the length of the longest proper part that is both the start and the end of the page.**

```text
Input    Output
abab<a   0 0 1 2 1 1
```

After `abab` the part `ab` is at both ends, so 2. The backspace leaves `aba` with 1, and `abaa` also reads 1.

## Understand The Problem

- The reading is the last value of the prefix function of the current page.
- Backspace only removes the end, so older values stay true.
- Backspace on an empty page changes nothing, but still gets a reading.

> **Note:** The usual loop is fast because its total work is bounded. Backspace breaks that bound.

## Coming Up With The Solution

### Example 1: the same costly letter again and again

Type `aaaa`, then `b`. The loop falls back 4, 3, 2, 1, 0 and finds 0. Press `<` and then `b` again, and it walks the same way once more. With 50000 letters and 25000 such pairs, this is over a billion steps.

**Why this example?** The page barely changes, yet each repeat pays the full price.

### Brute force

Try every length after each key. Even the plain prefix function with a stack is quadratic on the keys above.

### Optimal

Keep the automaton. The row of position `i` says, for each letter, how long the match is when `i` letters are matched and that letter comes. It is the row of position `pi[i]` with one change: the page's own letter leads to `i + 1`. When a letter `c` is typed, build the row, read `pi[i + 1]` from the copied cell before changing it, and store both. Backspace lowers the page length; the rows above are overwritten later. Each key costs 26 steps at most.

## Writing The Solution

Read the input, call `meterReadings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:typist-backspace-longest-borde-run]]

The time complexity is O(26 · q) and the extra space is O(26 · q).

Common mistake: keeping a row built for a letter that was deleted, or falling back only once.

**An average cost bound does not survive undo; make each step cheap by itself.**
