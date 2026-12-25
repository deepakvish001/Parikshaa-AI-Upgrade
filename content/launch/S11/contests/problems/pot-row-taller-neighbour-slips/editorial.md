## Problem

**Count the rows of n pots that match the readable slips.**

```text
Input     Output
4         8
1 1 1 0
```

The slips 1, 1, 1, 0 force heights to rise up to the tallest pot and then fall. Each of the three other pots picks one side, so there are 8 rows.

## Understand The Problem

- A slip counts only the direct neighbours that are taller.
- `-1` means any slip.
- The ends of the row have one neighbour, so an end pot never has slip 2.

> **Note:** A left to right build does not know the future neighbours. Building by height does.

## Coming Up With The Solution

### Example 1: three pots

Take 3 pots with slips 2, 0, 0. Pot 1 is placed first as a block that will get two taller pots. Pot 2 then joins one side of it, or makes a new block; with slip 0 it must have no free side, so it merges blocks or sits at an end. In the end only the row 2, 1, 3 and its mirror 3, 1, 2 remain, so the answer is 2.

**Why this example?** It shows that a new pot's free sides are exactly the taller neighbours it will have.

### Brute force

Try all n! rows and check each. With n = 1500 this cannot run.

### Optimal

Place pots from short to tall. The placed pots form blocks in row order. Each side of a new pot is one of three: it touches a shorter block, it stays free for a taller pot, or it is the end of the row. So its slip is the number of free sides. State: number of blocks and number of row ends used. Slip 2 opens a new block in one of the allowed gaps. Slip 1 either sticks to a free side of a block, or starts a block at a row end. Slip 0 merges two neighbouring blocks, or closes a block at a row end. The answer is one block with both ends used.

## Writing The Solution

Read the input, call `countRows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pot-row-taller-neighbour-slips-run]]

The time complexity is O(n²) and the extra space is O(n).

Common mistake: forgetting that a block at the end of the row leaves no gap outside it.

**Build by value, and let each new value decide only what it can already know.**
