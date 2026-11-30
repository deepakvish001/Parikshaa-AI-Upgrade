## Problem

**`n` students stand in a fixed order and are cut into rows of `k`; the last row may be shorter. We must print the tallest height of every row, in row order.**

```text
Input                          Output
7 3                            162 171 155
150 162 158 149 171 140 155
```

Row 1 is `150 162 158`, row 2 is `149 171 140`, and row 3 has only `155`. Their tallest heights are `162`, `171` and `155`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later. The first of Polya's steps is to say the problem in our own words: cut a list into blocks of `k`, and take the maximum of each block.

> **Note:** This is a revision problem, so the statement does not name the tool. Picking the tool is part of the work. Read the words slowly and ask which pattern they point to.

Let's break the statement into its **key parts**:

- We get **one line** of `n` heights and a row size `k`.
- Rows are made **in order**: positions `0..k-1`, then `k..2k-1`, and so on. Nobody is sorted or moved.
- The **last row can be shorter**. It still is a row, and it still gets printed.
- For each row we print **one number**: its biggest height.

We write the whole program ourselves, so let's write its shape first:

```cpp
int main() {
    // read n and k, read the n heights
    // for each row start = 0, k, 2k, ... while start < n
    //     best = the first height of the row
    //     look at the rest of the row, up to k students or the end of the line
    //     add best to the answer
    // print the answers with single spaces
    return 0;
}
```

### Questions about the input

- Can `k` be 1? **Yes**. Then every student is a row, and we print the whole line.
- Can `k` be equal to `n`? **Yes**. Then there is one row, and we print the tallest of all.
- Can heights repeat? **Yes**. A tie needs no special care: we print a height, not a name.
- How many students? **Up to 10^5**.

### Questions about the output

- How many numbers do we print? The number of rows, which is `n / k` rounded **up**: `(n + k - 1) / k`.
- One line, single spaces between the numbers.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 7, k = 3: 150 162 158 | 149 171 140 | 155   ->  162 171 155
```

**Why this example?** The last row has one student, so it tests the short row. It also has the tallest of all in the middle row.

```text
n = 5, k = 2: 120 135 | 140 128 | 133   ->  135 140 133
```

**Why this example?** In row 1 the tallest is the **last** student of the row. In row 3 the height `133` is smaller than the earlier `140`, so a maximum carried over from an old row would be wrong.

```text
n = 4, k = 4: 101 99 180 150   ->  180
```

**Why this example?** One single row. The answer is the plain maximum of the list.

Some observations:

- Row `r` (from 0) starts at index `r · k`. So the row starts are `0, k, 2k, ...`: a loop with a **step of k**.
- A row ends at `min(start + k, n)`. The `min` is what makes the last short row safe.
- Inside one row, this is the "max of a part of an array" pattern from the traversal chapter. The max must **start again** in every row.

### Brute force

For each row number `r`, walk the **whole line** and collect the students whose position divided by `k` is `r`:

```python
for r in range(rows):
    members = []
    for i in range(n):
        if i // k == r:
            members.append(heights[i])
    answer.append(str(max(members)))
```

This is correct, and `i // k` is a neat way to find a student's row. But it walks all `n` students for every row: with `k = 1` there are `n` rows, so it costs `n^2 = 10^10` steps.

### Optimal

Walk each row only once. For `start` in `0, k, 2k, ...`: set `best = heights[start]`, then for `j` from `start + 1` to `min(start + k, n) - 1`, if `heights[j] > best`, set `best = heights[j]`. Every student is looked at exactly once.

Let's run it by hand on the first example, starting from index 0:

- Row at start 0: `best = 150`. Index 1: `162 > 150`, so `best = 162`. Index 2: `158` is not bigger. Row answer `162`.
- Row at start 3: `best = 149`. Index 4: `171`, so `best = 171`. Index 5: `140`, no. Row answer `171`.
- Row at start 6: `best = 155`. The row ends at `min(9, 7) = 7`, so there is nothing more. Row answer `155`.

A wrong turn worth seeing: counting the rows as `n / k` with integer division. For `n = 7, k = 3` that is `2`, and the student `155` vanishes from the photo. **Lesson: "how many groups" is a division rounded up, and the last group needs `min` to stay inside the array.**

A second wrong turn: writing `best = 0` once, before all the rows. Row 3 of the second example then prints `140` again. **Lesson: a running maximum belongs to one group; start it fresh for each group.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the outer loop step by `k` and stop when `start >= n`? Yes.
- Does the inner loop stop at `min(start + k, n)`, not at `start + k - 1`? Yes.
- Is `best` set from the row's own first student, inside the outer loop? Yes.
- Are the answers printed with single spaces on one line? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each row start, each taller student, and each row answer.

[[visual:class-photo-rows-dry-run]]

### What is the time complexity?

Every student is compared once inside its own row, so the time complexity is `O(n)`, whatever `k` is.

### What is the space complexity?

`O(n)` for the heights and `O(n / k)` for the answers.

### Interesting observations

- A loop with step `k` plus `min(start + k, n)` is the standard way to cut a list into blocks.
- `i // k` tells the block of a position, and `i % k` tells the place inside the block.
- The answer count `(n + k - 1) / k` is "rounded up" division without any floating point.

### Common mistakes

- Dropping the last short row with `n / k`.
- Stopping the inner loop one student early.
- Not resetting the maximum for each row.
- Reading past the end of the array in the last row when the `min` is missing.

### Edge cases our tests check

`k = 1`, `k = n`, a last row of one student, the tallest student last in every row, heights that only go down, everyone the same height, only 90 and 200, and 10^5 students.

### Interview follow-ups

- "Print the shortest student of every row too." Keep a second running value in the same loop.
- "The rows are columns of a 2D grid." Then row `r` and column `c` map to index `r · k + c`: the same idea, read the other way.

**Reflection links a new idea to an old one: cutting a list into blocks is the 2D grid idea, where index `i` lives in row `i // k`, and each block runs the max pattern from the start.**
