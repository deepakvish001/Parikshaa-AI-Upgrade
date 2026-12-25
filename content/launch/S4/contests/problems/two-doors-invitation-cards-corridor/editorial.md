## Problem

**Share the rooms between two volunteers who start at opposite doors so that their total walk is smallest.**

```text
Input       Output
4 20        16
17 2 5 18
```

In sorted order the points are 0, 2, 5, 17, 18, 20. The widest gap is 12, between 5 and 17, so the answer is 2 · (20 - 12) = 16.

## Understand The Problem

- A volunteer who goes as far as some room passes all rooms before it on the way.
- So each one covers a block next to their own door, and walks it twice.
- The part between the two blocks is not walked at all.

> **Note:** The split does not have to be at the middle of the corridor, and the two need not get the same number of rooms.

## Coming Up With The Solution

### Example 1: a split far from the middle

L = 100, rooms 10, 45, 60, 95. The points are 0 10 45 60 95 100 with gaps 10, 35, 15, 35, 5. Skip a gap of 35: the total is 2 · 65 = 130.

**Why this example?** The best cut follows the widest empty stretch, wherever it is.

### Brute force

Try all ways to give each room to one of the two. That is 2^n ways, hopeless for 80000 rooms.

### Optimal

Sort the positions and put `0` in front and `L` at the end. Meera covers everything before the cut and Kabir everything after it, so only the gap at the cut is saved. Take the widest gap.

## Writing The Solution

Read the input, call `fewestSteps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-doors-invitation-cards-cor-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: sending each room to the nearer door.

**When two walkers cover a line from its ends, look for the widest gap.**
