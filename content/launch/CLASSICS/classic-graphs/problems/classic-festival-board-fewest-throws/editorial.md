## Problem

**Find the fewest throws from square 1 to the last square of a zigzag board.**

```text
Input      Output
3          2
-1 -1 -1
-1 -1 -1
-1 -1 8
```

On the 3 by 3 board, square 3 jumps to square 8. Throwing 2 puts you on 8, and throwing 1 reaches 9. So the answer is 2.

## Understand The Problem

- The board comes top row first, but numbering starts at the bottom left.
- You may pick every throw, so this is the best case, not luck.
- Only one jump happens per throw, even if the destination has a jump too.

> **Note:** A jump may go down, so squares are not visited in increasing order.

## Coming Up With The Solution

### Example 1: a 3 by 3 board with a trap

Let square 4 jump down to 1 and square 5 jump up to 8. From square 1 the throws reach 2, 3, 1, 8, 6 and 7. From 8 one more throw reaches 9. So 2 throws are enough.

**Why this example?** One jump helps and one hurts, so picking the biggest number on the die is not a safe rule.

### Brute force

Keep all squares reachable in exactly k throws and build the set for k + 1, up to 90000 times over 90000 squares. That is billions of steps.

### Optimal

Every throw costs 1, so the first time a breadth-first search touches a square, it has used the fewest throws. Put square 1 in a queue. For each of the 6 next squares, find its row from the bottom and its column, flip the column in odd rows, follow the jump once, and queue the result if it is new.

## Writing The Solution

Read the input, call `minThrows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-festival-board-fewest-run]]

The time complexity is O(n²) and the extra space is O(n²).

Common mistake: following a second jump from the destination, or forgetting that every second row runs backwards.

**Equal step costs and a fewest-steps question mean breadth-first search.**
