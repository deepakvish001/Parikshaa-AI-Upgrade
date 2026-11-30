## Problem

**We get an `n × m` grid of colour numbers. We must count the rows that read the same from the left and from the right.**

```text
Input          Output
4 5            2
3 1 4 1 3
2 7 7 2 5
5 6 1 6 5
4 2 9 8 4
```

Rows 1 and 3 read the same both ways. Row 2 has different ends. Row 4 has equal ends, but its second value 2 and its second last value 8 differ.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In a revision set the pattern is hidden in the words. "Rows and columns" says grid; "the same from the left and from the right" says compare a box with its mirror, like the two pointers of a reverse; "count the rows" says a counter with an `if`, once per row.

Let's break the statement into its **key parts**:

- We get `n` **rows** of `m` colour numbers.
- We check **rows**, not columns. This is important.
- A row passes only when **every** pair matches: box `j` and box `m - 1 - j`.
- The answer is **one number**: how many rows pass.
- A row of **one square** always passes.

We write the whole program ourselves, so let's write its shape first:

```cpp
int countSameRows(const vector<vector<int>>& g, int n, int m) {
    // for each row r:
    //     compare g[r][j] with g[r][m - 1 - j] for the first half of j
    //     if every pair matched, count the row
    // return the count
}
```

The grid goes in as `const&`: the function only reads it, and no copy is made.

### Questions about the grid

- Can `m` be 1? **Yes**. Then every row passes.
- Can `n` be 1? **Yes**. Then the answer is 0 or 1.
- How big? **`n · m ≤ 10^5`**, in any shape.

### Questions about the colours

- Range? **1 to 1000.** We only compare them.
- Can a colour repeat inside a row? **Yes**, often.

### Questions about the output

- One number from 0 to `n`.

## Coming Up With The Solution

Let's look at a few examples first.

```text
3 1 4 1 3
2 7 7 2 5
5 6 1 6 5
4 2 9 8 4      ->  2
```

**Why this example?** It has two good rows, a row with different ends, and a row whose ends match but whose inside does not.

```text
1 2 2 1
6 6 6 6
9 4 9 4        ->  2
```

**Why this example?** The rows have an even length, so there is no middle box. The last row repeats a pattern, but a repeat is not a mirror.

```text
7
8
7              ->  3
```

**Why this example?** Each row has one square, so every row passes. The column `7 8 7` also reads the same both ways, but columns do not matter here.

Some observations:

- In a row of length `m`, box `j` must match box `m - 1 - j`.
- Checking `j = 0 .. m / 2 - 1` is enough. The second half only repeats the same pairs, and a middle box matches itself.
- One bad pair is enough to fail a row, so we can stop that row at once.

### Brute force

Make a reversed copy of each row and compare it with the row:

```python
for row in g:
    if row == row[::-1]:
        count += 1
```

This is correct. But it builds a copy of every row, `n · m` extra boxes in all, and it always walks the whole row, even when the first pair already fails.

### Optimal

Walk the rows with `r`. For each row, start a flag `same = True`, then compare the first half of the boxes with their mirrors. On the first bad pair, set `same = False` and stop. After the inner loop, if `same` is still true, add 1 to the count.

```python
count = 0
for r in range(n):
    same = True
    for j in range(m // 2):
        if g[r][j] != g[r][m - 1 - j]:
            same = False
            break
    if same:
        count += 1
```

Let's run it by hand on the first sample, starting from box row 0 (row 1 of the plan). Here `m = 5`, so `j` goes 0, 1 and the middle box 2 is not checked:

- Box row 0: `3 == 3`, `1 == 1`. Same, so `count = 1`.
- Box row 1: `2 != 5` at `j = 0`. Stop: not the same.
- Box row 2: `5 == 5`, `6 == 6`. Same, so `count = 2`.
- Box row 3: `4 == 4`, then `2 != 8` at `j = 1`. Not the same.

The answer is 2, the expected output.

A wrong turn worth seeing: "first equals last" sounds like the whole rule, so we check only `g[r][0] == g[r][m - 1]`. On the first sample that counts box row 3 and prints 3. Another slip is to write `same = True` once, before the row loop. After box row 1 fails, `same` stays false for ever, and box row 2 is never counted, so it prints 1. **Lesson: check every pair, not only the ends, and reset a per-row flag inside the row loop.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `r` the outer loop, over rows? Yes.
- Is `same = True` set inside the row loop? Yes.
- Does `j` stop before `m / 2`? Yes, so no pair is checked twice.
- Is the mirror of box `j` box `m - 1 - j`? Yes; for `j = 0` that is the last box.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each row compares its pairs from the outside in, and the count grows for the good rows.

[[visual:same-rows-dry-run]]

### What is the time complexity?

Each row does at most `m / 2` comparisons, so the time complexity is `O(n · m)`, the size of the input.

### What is the space complexity?

`O(n · m)` to hold the grid, and `O(1)` extra: `count`, `same`, `r` and `j`.

### Interesting observations

- This is the two-pointer reverse from array modification, but we compare instead of swap.
- `break` stops only the inner loop. The outer loop goes on to the next row.
- For a row with one square, `m / 2 = 0`, so the inner loop never runs and the row passes. No special case is needed.

### Common mistakes

- Comparing only the first and the last value.
- Setting the flag once, outside the row loop.
- Walking columns instead of rows.
- Comparing box `j` with box `m - j`, one box too far.

### Edge cases our tests check

One square, one row of `10^5` squares, one column of `10^5` rows, every row good, no row good, rows with equal ends and a bad inside, a bad row followed by good rows, and grids whose columns read the same both ways but whose rows do not.

### Interview follow-ups

- "Also count the columns that read the same both ways." The same loop with `r` and `c` swapped, and `n` in place of `m`.
- "Print the numbers of the good rows." Push `r + 1` into a list instead of adding to the count.

**Reflection links a new idea to an old one: this is the reverse with two pointers, used as a check, once for each row of a grid.**
