## Problem

**List every k-th token of a walk that goes ring by ring and changes direction on every ring.**

```text
Input   Output
3 3 2   2 6 8 4
1 2 3
4 5 6
7 8 9
```

The border is walked clockwise: 1, 2, 3, 6, 9, 8, 7, 4. The middle chair 5 is the second ring. With k = 2 the 2nd, 4th, 6th and 8th chairs give 2, 6, 8 and 4.

## Understand The Problem

- A ring is the border of the rectangle that is still left.
- The count of chairs runs through the whole walk, not ring by ring.
- A ring of one row or one column has no direction to change.

> **Note:** The walk visits each chair once, so simulating it is fast enough. The work is in getting the order right.

## Coming Up With The Solution

### Example 1: a second ring that turns the other way

Take 4 rows and 4 columns holding 1 to 16, with k = 4. The border is 1, 2, 3, 4, 8, 12, 16, 15, 14, 13, 9, 5 and gives 4, 15, 5. The inner ring is walked downwards first: 6, 10, 11, 7. Its last chair is number 16, so 7 is picked.

**Why this example?** The inner ring shows the change of direction: a clockwise walk would have picked 10 instead of 7.

### Brute force

Move a marker step by step, keep a set of visited chairs and turn when the next chair is not allowed. It is correct, but building each ring as a set costs more than needed.

### Optimal

Keep top, bottom, left and right. For each ring write the top row, then the right column. If the ring has at least 2 rows and 2 columns, add the bottom row backwards and the left column upwards. On even rings keep the first chair and reverse the rest, which is exactly the anticlockwise walk. Count the chairs and take a token whenever the count divides by k.

## Writing The Solution

Read the input, call `prizeTokens`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:prize-seats-ring-by-ring-run]]

The time complexity is O(rows · cols) and the extra space is O(rows + cols).

Common mistake: adding the bottom row of a one-row ring again, or reversing a ring of one line, or resetting the counter at each ring.

**Four borders and one counter are enough for any layer by layer walk.**
