## Problem

**Give a code its lost zeros back without touching codes that lost nothing.**

```text
Input                                                              Output
1                                                                  {"codes": ["000417", "001200", "OT-9", "000305", "000088"]}
{"width": 6, "cells": [417, "1200.0", "OT-9", " 000305 ", 88.0]}
```

`417` and `88.0` get zeros in front, `1200.0` keeps its own two zeros, and `OT-9` stays.

## Understand The Problem

- A cell can be text, a whole number, or a number with `.0`.
- The width is a minimum. Longer codes are never cut.

> **Note:** The real cure is at the source: import the code column as text. Until every shop does that, this function guards the door.

## Coming Up With The Solution

### Example 1: a list with width 5 and the cells `300.0` and `GL-8.0`

`300.0` ends with `.0` and `300` is all digits, so it becomes `300` and then `00300`. In `GL-8.0` the part before `.0` is not all digits. Nothing is cut and nothing is added.

**Why this example?** It has one ending that must go and one that looks the same and must stay.

### Brute force

One pattern for the whole cell, digits and an optional `.0`, decides at once whether the cell is a number, and a loop adds zeros.

### Optimal

The intern's code has two bugs. `rstrip(".0")` eats all dots and zeros at the end, so use `endswith` and cut two letters. And `zfill` ran on every code, so ask `isdigit` first.

## Writing The Solution

Read the input, call `fix_code`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per list and the extra space is O(1).

Common mistake: Repairing with `replace(".0", "")`. It also cuts inside `7.05` and makes it `75`.

**A code is a name made of digits, never a number.**
