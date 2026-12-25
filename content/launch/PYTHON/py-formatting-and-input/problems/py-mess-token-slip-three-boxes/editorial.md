## Problem

**How do you build three fixed-width boxes with different sides and fill characters?**

```text
Input        Output
1            |**12***|poha........|    25|
12 poha 25
```

The room `12` is centred with 2 stars before and 3 after, `poha` is followed by 8 dots, and `25` has 4 spaces before it.

## Understand The Problem

- The width is the smallest size of a box, not the largest.
- The `|` marks are ordinary text in the string, so they also let you see the spaces.

> **Note:** text goes left by default and numbers go right, so writing the arrow yourself is safer.

## Coming Up With The Solution

### Example 1: one order of idli

Take room `305`, dish `idli` and rate `30`. The room uses 3 of 7 places, so 4 stars are needed, 2 on each side: `**305**`. The dish uses 4 of 12 places, so 8 dots follow it. The rate uses 2 of 6 places, so 4 spaces come before it. Joined with four `|` marks this is the slip.

**Why this example?** each box shows one side of alignment, and the numbers are easy to count.

### Brute force

Add fill characters one at a time in a loop until each box is wide enough. It works, but you need your own rule for the centred box and separate code for every side.

### Optimal

Python does the padding inside the braces. After the colon come the fill character, then the arrow, then the width, so `{room:*^7}` centres, `{dish:.<12}` keeps left and `{rate:>6}` keeps right. When the value is longer than the width, Python writes all of it.

## Writing The Solution

Read the input, call `token_slip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: using `str.center` for the room. It can put the extra star on the left, which is not the rule asked here.

**Inside the braces think fill, side, width, in that order.**
