## Problem

**Fix three bugs in a program that shows a level up screen.**

```text
Input    Output
Ravi 4   Player: Ravi
         Level: 4
         Next level: 5
```

Ravi finished level 4. The screen shows his name, the level 4 and the next level 5, with no other line.

## Understand The Problem

- The input has the name and then the finished level.
- The screen has exactly three lines.
- The third number is one more than the second.

> **Note:** The extra line at the top also counts as a mistake, because every printed character is checked.

## Coming Up With The Solution

### Example 1: the screen for Tara

Say the input is `Tara 12`. The correct screen is `Player: Tara`, `Level: 12` and `Next level: 13`. The buggy program prints a DEBUG line first, writes Levl and shows 12 as the next level.

**Why this example?** It shows all three bugs in one run, so you can fix them one at a time.

### Brute force

Throw away the starter and write the three lines again from the output format. That works for such a small program, but in real work you learn more by finding the mistakes.

### Optimal

Read the output and the format side by side. First delete the line that prints DEBUG, because it is not part of the screen. Next correct the spelling in the second label to `Level:`. Last, make the next level `level + 1` and print that. Run the sample again after each change.

## Writing The Solution

The input is already read for you. Write the rest in place of the comment.

[[code-tabs]]

## Testing / Reflection

[[visual:level-up-screen-three-bugs-run]]

The time complexity is O(1) and the extra space is O(1).

Common mistake: fixing only the two visible words and leaving the number as it is. Check the values as well as the labels.

**Compare your output with the expected one, line by line.**
