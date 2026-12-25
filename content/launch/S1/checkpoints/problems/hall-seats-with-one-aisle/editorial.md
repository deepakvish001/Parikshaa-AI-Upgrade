## Problem

**Draw r rows of c places with a path at place k.**

```text
Input   Output
2 4 2   #.##
        #.##
```

With 2 rows, 4 places and k = 2, each row is a hash, a dot and two hashes.

## Understand The Problem

- `r` is the number of rows and `c` the places in each row.
- `k` counts from the left and starts at 1.
- No spaces are printed inside a row.

> **Note:** The path is one column, so it is at the same place in all rows.

## Coming Up With The Solution

### Example 1: a small hall

Take 2 rows, 3 places and k = 3. Row 1 prints a hash for place 1, a hash for place 2 and a dot for place 3, then the line ends. Row 2 does the same, so both rows look equal.

**Why this example?** It shows the inner loop starting again from place 1 in every row.

### Brute force

Build one row as a list, change one character, and print the same row r times. It is short, but the learner skips the inner loop.

### Optimal

Write an outer loop that runs r times. Inside it, loop over the place number from 1 to c. Print a dot when the number equals k and a hash otherwise, without a newline. After the inner loop print a newline. The total work is at most 400 characters.

## Writing The Solution

Read the input, call `hallPlan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hall-seats-with-one-aisle-run]]

The time complexity is O(r · c) and the extra space is O(1).

Common mistake: putting the newline inside the inner loop, so every chair is on its own line.

**The inner loop makes one row, the outer loop repeats it.**
