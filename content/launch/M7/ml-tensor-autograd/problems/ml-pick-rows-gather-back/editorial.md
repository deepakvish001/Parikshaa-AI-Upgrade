## Problem

**Pick rows, or places along an axis, and send every slope back to the place its number came from.**

```text
Input                Output
1                    5.000000 6.000000 1.000000 2.000000 5.000000 6.000000 5.000000 6.000000
2 3 2 1              2.000000 0.000000 0.000000 0.000000 111.000000 3.000000
1 2 3 4 5 6
rows none 4 ;
2 0 2 -1
1 1 2 0 10 1 100 1
```

Row 2 appears three times in the pick, so its first column collects 1 + 10 + 100 = 111.

## Understand The Problem

- The result of `pick` has the shape of `rows` followed by the rest of the sheet.
- The filler row is copied forward but gets nothing back from that pick.
- `-1` and the last place are the same place.

> **Note:** Rows that nobody picked keep the slope 0. In a big table that is almost all of them, which is why some training rules treat such tables in a special way.

## Coming Up With The Solution

### Example 1: a word said twice

The sheet is 10, 20, 30. Pick the places 1, 1, 0 with seed 4, 5, 6. The result is 20, 20, 10. Going back, place 1 gets 4 and then 5, together 9; place 0 gets 6; place 2 gets 0. With an overwrite place 1 would show 5.

**Why this example?** The repeated place stands first, so the last copy alone gives a different sum.

### Brute force

Turn every place of the result into a flat place of the sheet and add one number at a time. It is right, but a loop in Python over each number of a batch is what array code should avoid.

### Optimal

Forward is indexing with an array. Backward uses the same places with an unbuffered add, which visits repeats one after the other. For the filler, make negative rows plain, compare, and leave those copies out before adding. For `pick_along`, one array of places for each axis turns the pick into ordinary indexing, and the same tuple serves both ways.

## Writing The Solution

Read the input, call `pick`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(numbers picked) and the extra space is O(numbers picked).

Common mistake: Clearing the filler row after the add. Slopes that another pick put there would vanish as well.

**What was copied many times on the way out is summed on the way back.**
