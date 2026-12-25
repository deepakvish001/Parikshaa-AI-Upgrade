## Problem

**Count how often the board mark changes and give the final mark.**

```text
Input                     Output
6 3                       3 157
150 152 153 154 157 155
```

The mark starts at 150. 152 is too close. 153 is 3 higher, so it is written. 157 is 4 higher than 153, so it is written. That makes 3 marks, and the last is 157.

## Understand The Problem

- `d` is the smallest gain that changes the board.
- The first jump is written without any test.
- The count includes that first mark.

> **Note:** A small jump never moves the board, even when several small gains come one after another.

## Coming Up With The Solution

### Example 1: a slow climb

Take d = 5 and jumps 20, 23, 24, 25, 27. The board shows 20. 23 and 24 are less than 5 higher. 25 is exactly 5 higher and is written. 27 is only 2 above 25. The answer is 2 marks, last 25.

**Why this example?** The gains are small each time, yet they add up against the old mark.

### Brute force

After each written jump, search the rest of the list again for the first one that is high enough. In the worst case this is about n^2 steps for n = 80000.

### Optimal

The only thing that decides a jump is the mark on the board. So keep `mark` and `count`. Start with the first jump. For each later jump, if `jump - mark >= d`, set `mark` to it and add 1. One pass, and nothing else is stored. Use subtraction or a 64-bit type, because `mark + d` can pass 2^31 − 1.

## Writing The Solution

Read the input, call `boardMarks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:high-jump-marks-on-the-board-run]]

The time complexity is O(n) and the extra space is O(1) besides the input.

Common mistake: comparing with the previous jump or the highest jump instead of the mark on the board.

**Name the one value that the rule compares with, and keep exactly that.**
