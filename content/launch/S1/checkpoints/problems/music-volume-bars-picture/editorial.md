## Problem

**Print a bar of symbols for each volume, with a dash for silence.**

```text
Input     Output
4         ###
3 0 5 1   -
          #####
          #
```

The volumes are 3, 0, 5 and 1. The lines are three symbols, a dash, five symbols and one symbol.

## Understand The Problem

- `n` is the number of moments.
- Each `h` becomes one line of output.
- Silence is shown by a `-` and not by an empty line.

> **Note:** The number of lines is always `n`.

## Coming Up With The Solution

### Example 1: a short beat

Take the volumes 2, 4, 0. The first line is `##`. The second is `####`. The third volume is zero, so the line is `-`. Three moments make three lines, in the same order.

**Why this example?** It has a silent moment at the end, which is easy to leave out.

### Brute force

Write each `#` one by one with an inner loop, then end the line. This is correct and clear, and it is how you would do it without any string shortcut.

### Optimal

Run the loop `n` times. Read one volume in each turn. If it is zero, print `-`. Otherwise print `#` that many times on one line. The outer loop makes the rows and the inner loop, or a repeat, makes the symbols in one row.

## Writing The Solution

Read the input, call `drawBars`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:music-volume-bars-picture-run]]

The time complexity is O(total volume) and the extra space is O(1).

Common mistake: printing an empty line for zero, or drawing one `#` too many by looping one step past `h`.

**One value becomes one row.**
