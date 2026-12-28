## Problem

**Read a text from the best symbol of every frame, with the place and the confidence of each symbol.**

```text
Input            Output
1                3
6 3 0            2 0 1 0.848215
0.00 0.00 2.00   2 3 3 0.786986
0.00 0.00 3.00   1 4 4 0.422319
1.00 0.00 0.00
0.00 0.00 2.00
0.00 1.00 1.00
4.00 0.00 0.00
```

The winners are 2 2 0 2 1 0, so there are three kept runs: symbol 2 in frames 0 to 1, symbol 2 in frame 3 and symbol 1 in frame 4.

## Understand The Problem

- A run is a stretch of neighbouring frames with one winner.
- A run of blank separates letters and then disappears.
- The confidence is a mean of probabilities, not of scores.

> **Note:** The best symbol per frame is a quick reading. It is not always the most likely text, because many frame paths can spell the same text.

## Coming Up With The Solution

### Example 1: a doubled letter

Frames `a a - a b`, with blank `-`. Runs: `a` (0 to 1), `-` (2), `a` (3), `b` (4). Dropping the blank run leaves `a a b`. Dropping blanks first gives `a a a b` and the merge makes it `a b`: one letter is lost.

**Why this example?** It shows both orders side by side, and only one keeps the doubled letter.

### Brute force

Walk frame by frame with a list of open runs. This is right and simple, but slow in Python for long recordings.

### Optimal

Take the largest score away from each frame, so no power is above 1. The winner's power is then exactly 1 and its probability is one over the sum of the frame. Mark every frame that differs from the one before, average between the marks, and drop the blank runs last.

## Writing The Solution

Read the input, call `read_frames`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T · K) and the extra space is O(T · K).

Common mistake: Shifting by the largest score of the whole recording. A quiet frame then has only zeros left, and its probabilities become `nan`.

**The blank must do its work before it leaves.**
