## Problem

**Run the commands on a row of cards and report what every T takes.**

```text
Input   Output
7       9
A 4     4
A 9     6
F
T
A 6
T
T
```

Cards 4 and 9 are added, then the row turns, so 9 is on the left. After adding 6 on the right, the takes give 4 and 6.

## Understand The Problem

- `A` always adds at the current right end.
- `T` always takes from the current left end.
- `F` changes which physical end is which.

> **Note:** Turning the row changes only our view of it.

## Coming Up With The Solution

### Example 1: a turn between two adds

Take A 2, F, A 8, T. Store 2 at the back. F sets the flag. Card 8 is stored at the front, so the store is 8, 2. T takes from the back and says 2.

**Why this example?** The card added after a turn must still appear at the right of what the players see.

### Brute force

Reverse a real list on each F. With 50000 cards and 50000 turns this is 2.5 billion moves.

### Optimal

Use a deque and a flag `turned`. When it is false, add at the back and take from the front. When it is true, add at the front and take from the back.

## Writing The Solution

Read the input, call `playRow`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:card-row-turn-around-game-run]]

The time complexity is O(q) and the extra space is O(q).

Common mistake: flipping the taking end but forgetting to flip the adding end too.

**To reverse cheaply, reverse the meaning of the ends, not the data.**
