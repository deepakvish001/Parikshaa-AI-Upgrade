## Problem

**Print a football result card: a score line and the total goals.**

```text
Input             Output
Lions Hawks 2 1   Lions 2 - 1 Hawks
                  Total goals: 3
```

Lions scored 2 and Hawks scored 1. Line 1 puts each team next to its own goals. Line 2 adds 2 and 1 to give 3.

## Understand The Problem

- The two names come first in the input, then the two goal counts.
- Line 1 puts the names at the two ends.
- Line 2 is the sum of the goals.

> **Note:** The order in the output is not the order in the input.

## Coming Up With The Solution

### Example 1: a close match

Say the input is `Falcons Eagles 3 3`. Line 1 is `Falcons 3 - 3 Eagles`. The total is 3 plus 3, which is 6, so line 2 is `Total goals: 6`.

**Why this example?** A draw shows that the two goal numbers can be the same, and the format does not change.

### Brute force

Store the pieces of the first line in a list and join them with spaces, and count the goals one at a time for the total. It works but the direct print is shorter.

### Optimal

First find the total with `x + y`. Then print line 1 in the order of the output format: the first name, its goals, a hyphen with a space on both sides, the second goals and the second name. Then print the label and the total on a new line. The input order and the output order differ, so follow the output format.

## Writing The Solution

The input is already read for you. Write the rest in place of the comment.

[[code-tabs]]

## Testing / Reflection

[[visual:football-final-result-card-run]]

The time complexity is O(1) and the extra space is O(1).

Common mistake: printing the values in the same order as the input. Then both names come together, which is not the card.

**Follow the output format, not the input order.**
