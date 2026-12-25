## Problem

**Find the least typing time when the first `L` letters can be repeated with a button.**

```text
Input      Output
8 1        6 2
abababac
```

The line starts with `ab` three times. Typing `ab` and pressing twice saves 2 letters each time at a cost of 1 second each, so 8 seconds become 6.

## Understand The Problem

- Only copies standing back to back from the very start can come from the button.
- One press saves `L - c` seconds, so it helps only when `L` is larger than `c`.
- `L = 0` means typing everything, which takes `n` seconds.

> **Note:** The smallest repeating block is not always the best. A block twice as long needs half as many presses.

## Coming Up With The Solution

### Example 1: a block and its double

Take `ababababab` with `c = 2`. With `L = 2` each press saves nothing. With `L = 4` there is one extra copy and it saves 2 seconds. So 8 seconds, with `L = 4`.

**Why this example?** The shortest block is useless here, while a longer block made of it helps.

### Brute force

For every `L`, compare the letter at each position with the letter `L` places before until they differ. On a line of one letter this is about 45 billion comparisons for 300000 letters.

### Optimal

The Z-array gives `z[L]`, the length for which the text at `L` matches the start of the line. A match of that length means `z[L] // L` extra copies, one after another. So the saving for this `L` is `(L - c)` times that number. Try all `L` from 1 up and keep a new one only when its saving is strictly larger. That also handles the tie rule and the case where nothing helps.

## Writing The Solution

Read the input, call `fewestPresses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:typist-again-key-first-block-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: trying only the smallest period of a repeated prefix. A multiple of it can save more when the button is slow.

**One Z value tells how many times a prefix repeats at the start.**
