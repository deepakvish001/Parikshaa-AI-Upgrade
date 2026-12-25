## Problem

**How do you build a grid in which every box is its own box?**

```text
Input     Output
2 2 2     1 1
1 1 1 5   1 1
1 2 1 7   1:5 0:0
          1:7 0:0
          0:0 0:0
          0:0 0:0
```

In sample 1 shelf 1 box 1 gets batch 5 and shelf 2 box 1 gets batch 7. Each has a count of 1, and the second rack shows only zeros because nothing was delivered to it.

## Understand The Problem

- `counts` holds numbers, `batches` holds lists; both are lists of rows.
- The program changes boxes in place, so two names for one list will show at once.
- Two calls must not share anything.

> **Note:** the trap has two levels here, the rows and the box lists.

## Coming Up With The Solution

### Example 1: two shelves from one row

With `g = [[0] * 2] * 3` there is one row of two zeros and three references to it. After `g[0][1] += 1` all three shelves print `[0, 1]`. The same happens with `[[]] * 2`: after `boxes[0].append(4)` both boxes hold 4.

**Why this example?** it is small enough to see that one change appears in several places.

### Brute force

Two nested loops that append `0` or a new list for every box. It is correct and takes the same time, only more lines.

### Optimal

A comprehension runs its expression again on every round, so `[[0] * c for _ in range(r)]` makes `r` different rows. For the lists use a comprehension at both levels: `[[[] for _ in range(c)] for _ in range(r)]`. Build inside the function without keeping anything between calls.

## Writing The Solution

Read the input, call `build_rack`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r * c + q) and the extra space is O(r * c + q).

Common mistake: using the star for the outer level, or `[[]] * c` for the box lists; the first delivery then appears in many boxes.

**Star repeats a reference, a comprehension creates again.**
