## Problem

**How do you take the block where chosen rows and chosen columns cross, and empty those cells?**

```text
Input      Output
1          40 50 60
2 3 1 3    10 20 30
10 20 30   0 0 0
40 50 60
1
0 1 2
```

Only shift 1 is chosen, with counters 0, 1 and 2, so `taken` is the second row and that row becomes zeros.

## Understand The Problem

- The order of `shifts` and `counters` is the order inside `taken`.
- The result has two dimensions even when one list has a single entry.
- The old amounts must survive the zeroing.

> **Note:** the chosen cells are all the crossings, not pairs.

## Coming Up With The Solution

### Example 1: four cells

Let the grid be `[[1, 2], [3, 4], [5, 6]]`, `shifts = [2, 0]` and `counters = [1, 0]`. The crossings in order are (2,1), (2,0), (0,1), (0,0), so `taken` is `[[6, 5], [2, 1]]`. The grid becomes `[[0, 0], [3, 4], [0, 0]]`.

**Why this example?** both lists are out of order, so the order of the answer is visible.

### Brute force

Two loops over the lists: save `cash[r][c]` and write 0. It is the plainest correct way, one step per chosen cell, all in Python.

### Optimal

With two plain index arrays, `cash[shifts, counters]` pairs them: element `i` is `cash[shifts[i], counters[i]]`, and lists of different length fail. `np.ix_` reshapes the two lists into a column and a row, and broadcasting then forms every crossing. Reading `cash[np.ix_(shifts, counters)]` makes a copy, so it keeps the old amounts. Assigning 0 to the same expression writes into `cash` itself.

## Writing The Solution

Read the input, call `collect_cash`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(h * w) and the extra space is O(p * q).

Common mistake: writing `cash[shifts][:, counters] = 0`, which fills a temporary copy and leaves the grid unchanged.

**`np.ix_` means every chosen row with every chosen column.**
