## Problem

**Find for every potter the cheapest chain of lessons back to potter 1.**

```text
Input        Output
5            0 32 62 16 48
9 4 6 7 3
8 3 2 9 4
3 4 10 2 6
```

Potter 2 pays 32 to potter 1. Potter 3 chooses between 80 and 62. Potter 4 cannot see potter 2 and pays 16. Potter 5 pays 48 to potter 1.

## Understand The Problem

- A teacher must be visible: nothing between is as tall as the teacher's chimney.
- The cost of a step depends on the teacher's rate and the student's lessons.
- The neighbour `i - 1` is always visible, so every potter has a teacher.

> **Note:** The visible potters are exactly a stack with strictly falling heights.

## Coming Up With The Solution

### Example 1: three potters

Chimneys 5, 3, 4, rates 4, 1, 2, lessons 1, 2, 10. Potter 2 pays 4·2 = 8. Potter 3 sees potter 2, and also potter 1 over chimney 3: 8 + 1·10 = 18 or 0 + 4·10 = 40, so 18. Then chimney 4 removes potter 2 from the stack.

**Why this example?** It shows both a visible far teacher and a potter who leaves the stack.

### Brute force

Check all earlier potters for each one. That is eight hundred million steps at the largest size.

### Optimal

A new chimney `h_i` pops every potter with chimney at most `h_i`. Each potter on the stack is a line `cost_j + s_j·x`, and potter `i` asks for the lowest line at `x = t_i`. A Li Chao tree answers this. Since potters leave in the reverse order of entry, log each node change and undo it on a pop. Answer the query before popping, because chimney `i` itself does not hide anything from potter `i`.

## Writing The Solution

Read the input, call `lessonCosts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:chimney-in-sight-glaze-teacher-run]]

The time complexity is O(n log n) and the extra space is O(n log n).

Common mistake: keeping the lines of popped potters, or using a convex hull that needs lines in slope order, which the rates do not give.

**When things leave in reverse order, an undo log turns an insert only structure into a full one.**
