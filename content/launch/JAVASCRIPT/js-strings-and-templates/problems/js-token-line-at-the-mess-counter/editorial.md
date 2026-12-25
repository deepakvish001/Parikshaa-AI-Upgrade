## Problem

**How do you build a neat token line from a number, a messy name and a count?**

```text
Input         Output
2             #0007 Ravi ooo
7 3 Ravi      #0042 Asha -
42 0   Asha
```

`7` becomes `0007`, the name `Ravi` is already clean, and three rotis are `ooo`.

## Understand The Problem

- The token is a number, so it must become a string before padding.
- Only the outer spaces of the name go away.

> **Note:** four is the smallest width, not the largest.

## Coming Up With The Solution

### Example 1: a late order

Take token `305`, the name with two spaces before `Neha`, and `2` rotis. `String(305)` is `305`, and `padStart(4, "0")` adds one zero: `0305`. `trim()` gives `Neha`. `"o".repeat(2)` gives `oo`. The line is `#0305 Neha oo`.

**Why this example?** it uses all three methods once and each one returns a new string.

### Brute force

Write loops: add a zero while the text is shorter than four, move two pointers inward past the spaces, and add `o` once for every roti. It is correct but takes many lines, and each loop can be off by one.

### Optimal

Each job has a ready method. `padStart(4, "0")` fills the front up to width four and leaves longer strings alone. `trim()` removes spaces at both ends. `repeat(rotis)` writes the letter that many times. A template literal joins the pieces. The only special case is `0` rotis, where `repeat` gives an empty string.

## Writing The Solution

Read the input, call `tokenLine`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * length) and the extra space is O(n * length).

Common mistake: making the width with `("0000" + token).slice(-4)`, which throws away the first digit of `12345`.

**`padStart` only adds, it never cuts.**
