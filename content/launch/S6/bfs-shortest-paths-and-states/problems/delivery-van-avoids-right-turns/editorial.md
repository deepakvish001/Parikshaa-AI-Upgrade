## Problem

**Find the fewest right turns needed to drive from the depot to the customer.**

```text
Input   Output
2 4     1
S...
###T
```

The top row is driven east. The customer is below the last square, and going south while facing east is a right turn. So the answer is 1.

## Understand The Problem

- Only right turns cost. Left turns and straight moves are free.
- The first move may be in any direction, with no cost.
- A U-turn in one move is not allowed, so a dead end traps the van.

> **Note:** Three left turns around a block point the van the same way as one right turn, and they are free. So the shortest road is often not the best.

## Coming Up With The Solution

### Example 1: a small block with one signal

In a 2 by 2 open city the depot is at the top left and the customer at the bottom right. Drive south first, then turn left to go east. No right turn is needed, so the answer is 0.

**Why this example?** Driving east first would need a right turn, so the first move matters.

### Brute force

Keep a cost for each square and direction, and pass over all of them until nothing changes. A winding road of 20000 squares needs thousands of passes, billions of steps.

### Optimal

A state is a square and the direction the van faces. From it there are three moves: straight and left cost 0, right costs 1. Use a deque: put free moves at the front and paid moves at the back. Start with all four directions of the depot at 0. Take the smallest of the four values at the customer.

## Writing The Solution

Read the input, call `fewestRightTurns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:delivery-van-avoids-right-turn-run]]

The time complexity is O(r · c) and the extra space is O(r · c).

Common mistake: keeping one cost per square. The same square reached facing another way allows different moves.

**If the next move depends on how you arrived, the arrival is part of the state.**
