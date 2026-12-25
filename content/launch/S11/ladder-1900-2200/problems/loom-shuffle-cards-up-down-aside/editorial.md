## Problem

**Find the fewest cards used up or down that reach the goal, and how many such choices exist.**

```text
Input   Output
4 3     2 4
2 3 1
2 1 3
1 3 2
2 1 3
1 3 2
```

Cards 2 and 3 are the only pair that works, and each can be up or down, so 2 cards in 4 ways.

## Understand The Problem

- `goal[i]` is the hole where thread `i` must end.
- A card moves whole holes, and its order in the stack is fixed.
- The answer is a pair, or `-1`.

> **Note:** The order of cards cannot change, because one shuffle after another is not the same as the other way round.

## Coming Up With The Solution

### Example 1: undoing from the end

Take two cards on 3 threads. To reach a goal, run card 1 forwards from the start. From the goal, undo card 2. If both give the same arrangement, that pair of choices works.

**Why this example?** It shows why the second half runs from the last card towards the middle.

### Brute force

Try 3 choices for each of 22 cards. That is about 31 billion paths, far too slow.

### Optimal

Cut the stack in half. From the start, apply up, down or aside for the first 11 cards, and keep for each arrangement the fewest cards and the number of ways. From the goal, do the same with the other cards, last card first; up and down are each other's reverse, so the same two moves are used. Each side has at most 177147 entries. For each arrangement on both sides, add the two card counts, multiply the two way counts, and keep the smallest sum.

## Writing The Solution

Read the input, call `fewestCards`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:loom-shuffle-cards-up-down-asi-run]]

The time complexity is O(3^(n/2) · (t + n)) and the extra space is O(3^(n/2)).

Common mistake: applying the second half in forward order, or keeping one way where several reach the same arrangement.

**When steps can be undone, meet in the middle and combine counts with a product.**
