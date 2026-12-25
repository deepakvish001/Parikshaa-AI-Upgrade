## Problem

**Find the number of passes and looks needed to take the sheets in order while walking down and up in turns.**

```text
Input     Output
4         3 11
3 1 4 2
```

With pile 3 1 4 2, two sheets fit in the first pass, one in the second and one in the third, which stops at place 3.

## Understand The Problem

- `pile[i]` is the roll number at place `i` from the top.
- Passes go down, up, down, and so on.
- A full pass is `n` looks; the last one stops early.

> **Note:** A pulled sheet still counts as a place to look at, so places never shift.

## Coming Up With The Solution

### Example 1: a small pile

Take pile 2 3 1. Places of 1, 2, 3 are 3, 1, 2. Pass 1 goes down to sheet 1 at place 3. Sheet 2 is above, so pass 2 goes up; it meets place 2 first, which holds 3, not needed yet, then finds 2 at place 1. Sheet 3 is below place 1, so pass 3 goes down and stops at place 2. Looks: 3 + 3 + 2 = 8.

**Why this example?** A sheet seen before its turn has to wait for another pass.

### Brute force

Walk the pile place by place, pass after pass. There can be n passes of n places, 10 billion looks.

### Optimal

Store `place[roll]`. Take the rolls from 1 to n. While walking down, the next one is in the same pass only if its place is larger; while walking up, only if it is smaller. Otherwise a new pass starts in the other direction. The looks are `(passes - 1) · n` plus the distance of sheet n from the end where the last pass began.

## Writing The Solution

Read the input, call `sheetPasses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:exam-sheet-pile-up-and-down-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: starting each pass at the top, or measuring the last upward pass from the top.

**Ask where each number is, not what is at each place.**
