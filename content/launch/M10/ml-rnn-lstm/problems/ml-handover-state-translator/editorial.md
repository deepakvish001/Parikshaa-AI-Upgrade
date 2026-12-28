## Problem

**Read each line into one state, write from it word by word with a flag choosing what is fed in, and return the mean loss and the picks.**

```text
Input       Output
1           0.873081
2 2 2 1     2 1
2 1 3 1 0   2 -1
2 1
2 1
0 1
1 0
1 1
1 2
1 0
1 1
1
-1
1
0.5
0
0
2
1
1
1
0
1 0 -1
0 0.5 0
```

Row 1 feeds its own first pick because its flag is 0, and row 2 has a single real target place, so three places make the mean.

## Understand The Problem

- The reader and the writer share the size `H`, because the state goes across; word tables may differ.
- The first flag is ignored, as the start word is always fed at place 0.
- `picks` holds the writer's choices, not the words that were fed in.

> **Note:** With the right word always fed in, training is calm, but the writer never learns to recover. A mix of flags lets it practise.

## Coming Up With The Solution

### Example 1: one wrong pick

The right line is A B. At place 0 the writer picks C. With flag 1, place 1 is fed A; with flag 0 it is fed C. In both cases place 1 is judged against B, and place 0 has already paid for missing A.

**Why this example?** It parts the two uses of the right word: being fed in, and being compared with.

### Brute force

Do each row alone in plain lists. It is right, but 48,000 steps with 80 state numbers take plain Python far too long.

### Optimal

The reader runs over columns and keeps the old state where a row has ended. The writer keeps `own`, the picks of the place before, and one `where` on the flag column builds the fed words. Subtract the largest score before `exp`. Add the loss for rows still live and divide at the end by the sum of the target lengths.

## Writing The Solution

Read the input, call `handover`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N (S + M) H (D + G + H + K)) and the extra space is O(N (H + K + M)).

Common mistake: Averaging row by row first. A word in a short row then counts more than a word in a long one.

**The flag decides what goes in; the right word always decides the loss.**
