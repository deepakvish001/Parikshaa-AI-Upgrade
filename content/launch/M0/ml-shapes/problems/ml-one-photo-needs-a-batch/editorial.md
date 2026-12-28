## Problem

**Dress one photo as a stack of one, run the ready function, and undress it again.**

```text
Input      Output
2          2 3
2 3        2 0 5 30 1 0
12 10 15   1 3
40 11 10   2 4 0
1 3
7 9 5
```

The first photo's smallest number is 10, so 12 becomes 2 and 40 becomes 30. The second photo goes in as `(1, 1, 3, 1)` and must come out as `(1, 3)`.

## Understand The Problem

- `(h, w)` has 2 axes; the machine wants 4.
- An axis of size 1 changes the shape, not the numbers.
- When `h` or `w` is 1, that 1 belongs to the photo.

> **Note:** Almost every trained model works on batches, so this small step comes before each single prediction.

## Coming Up With The Solution

### Example 1: a thin strip of paper

The photo `[[6, 4]]` has shape `(1, 2)`. With the two new axes it is `(1, 1, 2, 1)`. The machine takes off 4 and gives 2 and 0. Taking off place 0 and place 3 leaves `(1, 2)` and the table `[[2, 0]]`.

**Why this example?** Three of the four sizes are 1 here, so it shows that size alone cannot tell which axes were added.

### Brute force

Skip the machine and do its work with loops on plain lists. It is just as many steps, but with a real model you cannot rewrite the inside.

### Optimal

Put a new axis at place 0 for the stack and a new axis at place 3 for the colour. Call the machine once. Then remove place 0 and place 3 by name. The numbers never move, so this costs nothing extra.

## Writing The Solution

Read the input, call `clean_one`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(h · w) and the extra space is O(h · w).

Common mistake: Calling squeeze without saying which axes. It works on most photos and breaks on the first one with a single row or column.

**Take off only what you put on.**
