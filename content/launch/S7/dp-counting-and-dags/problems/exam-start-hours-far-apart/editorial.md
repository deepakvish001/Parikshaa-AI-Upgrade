## Problem

**Count the lists of start hours where each hour is inside its window and neighbours are at least g apart.**

```text
Input   Output
3 5 2   14
1 3
2 5
1 4
```

Paper 1 can use 1, 2 or 3. Each hour of paper 2 counts only the earlier hours at least 2 away. Carrying the rows on to paper 3 gives 14.

## Understand The Problem

- `lo[i]` to `hi[i]` is the window of paper `i`.
- Differing by exactly `g` is allowed.
- With `g = 0` every choice inside the windows is allowed.

> **Note:** Both directions matter: the next paper may be earlier or later.

## Coming Up With The Solution

### Example 1: two papers with a gap of 2

Take paper 1 with hours 1 to 4 and paper 2 with hours 2 to 3, and g = 2. Hour 2 of paper 2 may follow only hour 4, so 1 way. Hour 3 may follow only hour 1, so 1 way. The answer is 2.

**Why this example?** It shows that the allowed earlier hours can lie on either side, while the block in the middle is forbidden.

### Brute force

For each paper and each hour, look at every hour of the paper before and add the counts that are far enough. With 1000 papers and 1000 hours this is about a billion steps.

### Optimal

Let `ways[x]` be the timetables that end at hour `x`. The next row at `x` takes everything in the old row except hours from `x - g + 1` to `x + g - 1`. That is one unbroken block, so prefix sums give it in one subtraction. Cut the block at 1 and `h`. When `g` is 0 the block is empty, so subtract nothing. Keep only the last row, and keep results non-negative after the modulo.

## Writing The Solution

Read the input, call `countTimetables`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:exam-start-hours-far-apart-run]]

The time complexity is O(n · h) and the extra space is O(h).

Common mistake: forgetting that a difference taken after a modulo can be negative in C++ or Java, and using the block formula when `g` is 0.

**When a transition takes everything except one block, subtract that block with prefix sums.**
