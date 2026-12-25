## Problem

**Print how many students of the class are present today.**

```text
Input    Output
40 3 2   Present: 35
```

The list has 40 students. 3 boys and 2 girls are absent, so 5 are away and 35 are in the room.

## Understand The Problem

- `total` counts every student on the list.
- `boys` and `girls` count only the absent ones.
- The answer is printed after the words `Present: `.

> **Note:** The two absent groups never add up to more than the list, so the answer is never negative.

## Coming Up With The Solution

### Example 1: a smaller class

Take a class of 20 with 4 boys and 1 girl absent. First take the 4 boys away, which leaves 16. Then take the 1 girl away, which leaves 15. The program prints the label and then 15.

**Why this example?** Both groups are not zero and they are different, so a sign mistake changes the answer.

### Brute force

You could cross out one absent student at a time. It works, but it takes as many steps as there are absent students, when one subtraction is enough.

### Optimal

Every absent student must be taken away once. So subtract `boys` and then `girls` from `total`, store it in `present`, and print the text and the number on one line.

## Writing The Solution

The input is already read for you. Write the rest in place of the comment.

[[code-tabs]]

## Testing / Reflection

[[visual:morning-attendance-present-cou-run]]

The time complexity is O(1) and the extra space is O(1).

Common mistake: writing `total - (boys - girls)`, which adds the girls back.

**Take away each group once, and copy the label exactly.**
