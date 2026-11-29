## Problem

**We get an `n × n` grid of distances. Print `YES` if `g[i][j] == g[j][i]` for every `i` and `j` (the grid equals its transpose), otherwise `NO`.**

```text
Input          Output
3              NO
0 5 8
5 0 6
8 4 0
```

Row 0 and column 0 agree: `g[0][1] = g[1][0] = 5` and `g[0][2] = g[2][0] = 8`. But `g[1][2] = 6` and `g[2][1] = 4`. One pair that differs is enough, so the answer is `NO`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Mirror" can mean many things: left-right, top-bottom, or across the diagonal. Asking which one is the first question here, and the statement answers it with a formula.

Let's break the statement into its **key parts**:

- The grid is **square**: `n` rows and `n` columns.
- The rule is **`g[i][j] == g[j][i]`**. The row and the column numbers swap. This is the mirror across the **main diagonal**, the line from the top-left corner to the bottom-right corner.
- It must hold for **every pair**. One broken pair makes the answer `NO`.
- The output is a word: `YES` or `NO`, in capital letters.

Before any logic, let's write the shape of the code we will fill in:

```cpp
bool isSymmetric(const vector<vector<int>>& g) {
    // true if g[i][j] == g[j][i] for every i, j
}
```

We don't know the body yet. But we know what goes in (a square grid) and what comes out (true or false).

### Questions about the grid

- Can `n` be 1? **Yes**. Then there is no pair, and the answer is `YES`.
- How big can `n` be? **Up to 300**, so 90000 cells.
- Can distances be 0? **Yes**. The diagonal is usually 0, but it can be anything.
- Can values repeat? **Yes**. A grid full of the same number is `YES`.

### Questions about the output

- Is there always an answer? **Yes**: `YES` or `NO`.
- Do the diagonal cells matter? **No**. `g[i][i] == g[i][i]` is always true.

> **Note:** Writing the rule for one concrete pair helps a lot. For `i = 1, j = 2`: compare row 1, column 2 with row 2, column 1. Two different cells, on opposite sides of the diagonal.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
0 12 7 30
12 0 9 18
7 9 0 25
30 18 25 0     ->  YES
```

**Why this example?** It is a real-looking chart where every pair matches. It lets us count how many pairs we really need to check: 6 for 4 towns.

```text
0 5 8
5 0 6
8 4 0          ->  NO
```

**Why this example?** Row 0 and column 0 match, so a lazy check of only the first row would say `YES`. The break is lower down, at `(1, 2)`.

```text
1 2 1
3 4 3
5 6 5          ->  NO
```

**Why this example?** Every row reads the same from the right. That is a left-right mirror, and it fools code that checks the wrong mirror. But `g[0][1] = 2` and `g[1][0] = 3`, so the answer is `NO`.

We will use the first example for the hand run, because there every pair is checked and nothing stops early.

Some observations:

- The cell `(i, j)` and the cell `(j, i)` form a **pair**. Checking `(1, 2)` already checks `(2, 1)`.
- A cell on the diagonal, `(i, i)`, is its own partner. It never breaks the rule.
- So we only need the cells **above the diagonal**: `j > i`. There are `n · (n - 1) / 2` of them.
- One mismatch is enough to answer `NO`, so we can **stop early**.

### Brute force

The most direct idea follows the words "equal to its transpose". Build the transpose `t` as a new grid, with `t[j][i] = g[i][j]`. Then compare `t` and `g` cell by cell.

```python
t = [[0] * n for _ in range(n)]
for i in range(n):
    for j in range(n):
        t[j][i] = g[i][j]
same = True
for i in range(n):
    for j in range(n):
        if t[i][j] != g[i][j]:
            same = False
```

This is correct, and for `n = 300` it is fast enough. But it builds a whole second grid, and it compares every pair twice: once as `(1, 2)` and again as `(2, 1)`. It also compares every diagonal cell, which can never fail.

### Optimal

We don't need the copy. `t[i][j]` is just `g[j][i]`, so we can read it straight from `g`. And by the first observation we only need `j > i`:

```python
def is_symmetric(g):
    n = len(g)
    for i in range(n):
        for j in range(i + 1, n):
            a = g[i][j]
            b = g[j][i]
            if a != b:
                return False
    return True
```

Let's run it by hand on the 4-town chart, starting from `i = 0`:

- `i = 0`: `j = 1`: `12` and `12`, same. `j = 2`: `7` and `7`, same. `j = 3`: `30` and `30`, same.
- `i = 1`: `j = 2`: `9` and `9`. `j = 3`: `18` and `18`.
- `i = 2`: `j = 3`: `25` and `25`.
- `i = 3`: `j` would start at 4, so the inner loop does not run.

Six pairs, all equal, so we return true and print `YES`. On the 3-town example, the pair `(1, 2)` gives `6` and `4`, and we return false at once.

A wrong turn worth seeing: the word "mirror" makes many people think of a row reading the same from both ends, and they write `g[i][j] == g[i][n - 1 - j]`. On `1 2 1 / 3 4 3 / 5 6 5` that check says `YES`, but the right answer is `NO`. And on the correct 4-town chart it says `NO`, because `0 12 7 30` does not read the same from the right. **Lesson: turn a picture word like "mirror" into a formula first, and test the formula on one pair.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `j` start at `i + 1`, so each pair is seen once and the diagonal is skipped? Yes.
- Do we compare `g[i][j]` with `g[j][i]`, the row and column swapped? Yes.
- Do we return false at the first mismatch, and true only after both loops end? Yes.
- Is `n = 1` handled? Yes: the inner loop never runs and we return true.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each pair above the diagonal and its partner below it.

[[visual:mirror-check-dry-run]]

### What is the time complexity?

We check `n · (n - 1) / 2` pairs at most, so the time complexity is `O(n^2)`. Reading the grid is also `O(n^2)`, so we cannot do better.

### What is the space complexity?

`O(1)` extra. The brute force needed `O(n^2)` extra for the copy.

### Interesting observations

- Swapping `i` and `j` is the whole idea of a transpose. Here we never build it; we only read `g[j][i]`.
- Looking only above the diagonal halves the work and removes the useless diagonal checks.
- Returning early is safe for a "for every pair" question: one counter-example settles it.

### Common mistakes

- Checking only row 0 against column 0.
- Using the left-right mirror `g[i][n - 1 - j]` instead of `g[j][i]`.
- Writing `j` from `i` instead of `i + 1`. It still works, but it also checks the diagonal.
- Returning true inside the loop after the first pair that matches.

### Edge cases our tests check

One town, two towns, a broken pair only at the very last position, a break below row 0, rows that read the same from the right, a grid full of one number, different diagonal values, all zeros, the biggest values, and a 300 × 300 chart.

### Interview follow-ups

- "Check if the grid is a left-right mirror instead." Compare `g[i][j]` with `g[i][n - 1 - j]` for `j < n / 2`.
- "Make the grid symmetric by copying the upper half down." Set `g[j][i] = g[i][j]` for every `j > i`.
- "Check the other diagonal, from the top-right to the bottom-left." The partner of `(i, j)` is `(n - 1 - j, n - 1 - i)`.

**Reflection links a new idea to an old one: checking a mirror across the diagonal is the transpose from the lesson, read one pair at a time instead of copied.**
