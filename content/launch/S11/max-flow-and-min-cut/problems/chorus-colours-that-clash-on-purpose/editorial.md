## Problem

**Give each dancer white or red so that the claps from single dancers and from neighbours of different colours are as large as possible.**

```text
Input   Output
2 3     46
5 1 4
2 6 9
2 4 1
5 2 3
3 3
3 3
2 2 2
```

The best choice is almost a chessboard, but the bottom right dancer takes white for 9 claps instead of red for 3. It loses 5 claps of contrast and gains 6.

## Understand The Problem

- Each dancer has two numbers, one for each colour.
- A contrast bonus is earned only when two side neighbours differ.
- The colours are free to choose, so no costume limit matters.

> **Note:** Changing one dancer at a time can get stuck: sometimes a whole group must change together.

## Coming Up With The Solution

### Example 1: two dancers in a row

Take two dancers who both like white by 9 to 1, and a contrast bonus of 10. Both white gives 18. One white and one red gives 9 + 1 + 10 = 20, so one of them takes red.

**Why this example?** It shows that the bonus can beat what a dancer likes.

### Brute force

Try all 2^(r·c) colourings. A 30 by 30 chorus has 2^900 of them.

### Optimal

Count everything first and subtract what is lost. A dancer loses the number of the colour not taken. A cut handles "lose this if the two are on different sides", but here the bonus is lost when the colours are equal. Colour the floor like a chessboard and, on black squares, swap the meaning of white and red. Neighbours always have different square colours, so "different costumes" now means "same side". Join a source to each dancer with the first number and each dancer to a sink with the second. Join neighbours both ways with their bonus. The answer is the sum of all numbers minus the maximum flow.

## Writing The Solution

Read the input, call `mostApplause`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:chorus-colours-that-clash-on-p-run]]

The time complexity is one maximum flow on rc + 2 nodes and the extra space is O(rc).

Common mistake: running the cut without the swap. That rewards equal colours, the opposite of what is asked.

**When a cut wants the reward the other way round, flip one side of the chessboard.**
