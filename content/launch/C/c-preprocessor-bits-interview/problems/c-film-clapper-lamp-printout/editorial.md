## Problem

**What does a program with two unbracketed macros and a static local print, even when the loop is huge?**

```text
Input   Output
1       7 6
0 3
```

The first three claps flip lamps 0, 1 and 2, giving the values 1, 3 and 7. The counts of lit lamps are 1, 2 and 3, so the line prints 7 and 6.

## Understand The Problem

- `TOP` expands to `1u << 8 - 1`, and subtraction binds before the shift, so it is 128.
- `PICK(take + 5)` expands to `take + 5 % 5`, so `spot` is simply `take`.

> **Note:** `take` lives as long as the program, so the second input line continues where the first stopped.

## Coming Up With The Solution

### Example 1: the top lamp

Start at 0 and clap eight times in one line. The first seven claps give 127. The eighth flips lamp 7, giving 255, and now the test against 128 is true, so lamps 0 and 1 flip back off and the board holds 252.

**Why this example?** it is the first clap where the second rule does anything.

### Brute force

Run the loop as written. It is right, but one line may ask for a million million claps.

### Optimal

The next state depends only on `lamps`, which has 256 values, and `take % 8`. So within 2048 claps a state repeats. Record the lit total at every step, find where the repeat starts, then add the total of one cycle times the number of whole cycles and the leftover part. Keep your own running `take` across lines.

## Writing The Solution

Read the input, call `shoot`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(t * 2048) and the extra space is O(2048).

Common mistake: reading the macros as if they had brackets, or setting the static local back to zero for every line.

**A macro is text, and a static variable remembers.**
