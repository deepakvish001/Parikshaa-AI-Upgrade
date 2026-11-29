## Problem

**We get a square grid with `n` rows and `n` columns. We must return the difference between the sum of the main diagonal and the sum of the other diagonal, without its sign, from a function `diagonalDifference(g)`.**

```text
Input                Output
3                    13
4 1 7
2 5 3
8 6 -2
```

The main diagonal is `4 + 5 + (-2) = 7`. The other diagonal is `7 + 5 + 8 = 20`. The difference is `7 - 20 = -13`, so we print `13`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Each answer can change the loop, the data type or an edge case.

Let's break the statement into its **key parts**:

- We get `n`, then `n` lines of `n` numbers. The grid is **always square**, so both diagonals have exactly `n` cells.
- The **main diagonal** is the cells where the row number equals the column number: `g[i][i]`.
- The **other diagonal** starts at the top-right corner. In row `i` it is the cell `g[i][n - 1 - i]`, because there the row and the column always add up to `n - 1`.
- We return **one number**, and it is never negative: we drop the sign of the difference.

Before any logic, let's write the shape of the code we will fill in:

```cpp
long long diagonalDifference(const vector<vector<int>>& g) {
    int n = g.size();
    long long mainSum = 0;
    long long otherSum = 0;
    // add the two diagonal cells of every row
    return llabs(mainSum - otherSum);
}
```

We already know two things from the shape: there are two running sums, and they are **`long long`**, not `int`. Let's see why.

### Questions about the grid

- Can the grid be empty? **No**. `n` is at least 1.
- How big can it be? **Up to 250 rows and 250 columns.**
- Is it always square? **Yes**. That is what makes "corner to corner" possible.

### Questions about the numbers

- Can a number be negative? **Yes**. A loss is negative.
- How big is one number? **From -10^9 to 10^9.**
- Do we need 64-bit sums? **Yes**. A diagonal has up to 250 cells, so a sum can reach 2.5·10^11, far above the `int` limit of about 2.1·10^9. Even two cells of 10^9 already make 2·10^9, and three pass the limit.

> **Note:** The grid cells fit in an `int`, but their sum does not. The type of a sum depends on how many values we add, not only on how big one value is.

### Questions about the output

- One number on one line. If `n` is odd, the centre cell is on both diagonals and simply cancels out in the difference.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
3
4 1 7
2 5 3        ->  13
8 6 -2
```

**Why this example?** It has a centre cell, a negative number, and the other diagonal is bigger than the main one, so `main - other` is negative and the sign must be dropped.

```text
2
1 2
3 4          ->  0
```

**Why this example?** `n` is even, so no cell is on both roads. The main road is `1 + 4 = 5` and the other is `2 + 3 = 5`.

```text
2
1000000000 -1000000000
-1000000000 1000000000   ->  4000000000
```

**Why this example?** The answer is bigger than any `int`. Code that keeps its sums in `int` prints a wrong number here.

We will use the first example for our hand run: it is small and it shows every part of the idea.

Some observations:

- In every row there is **exactly one cell of each diagonal**. So one loop over the rows is enough; we do not need a loop over columns.
- On the main diagonal the column is `i`. On the other diagonal the column is `n - 1 - i`: row 0 takes the last column, the last row takes column 0.
- The order of the subtraction does not matter, because we drop the sign at the end.

### Brute force

The most direct idea: walk every cell and ask "is it on a diagonal?".

```python
for r in range(n):
    for c in range(n):
        if r == c:
            main_sum += g[r][c]
        if r + c == n - 1:
            other_sum += g[r][c]
```

This is correct, and it even handles the centre cell: both tests are true there, so it goes into both sums. But it looks at all `n · n` cells to use only `2 · n` of them. We know exactly which cell of each row we want, so let's go straight to it.

### Optimal

One loop over `i`. In row `i`, add `g[i][i]` to the main sum and `g[i][n - 1 - i]` to the other sum.

```python
def diagonal_difference(g):
    n = len(g)
    main_sum = 0
    other_sum = 0
    for i in range(n):
        main_sum += g[i][i]
        other_sum += g[i][n - 1 - i]
    return abs(main_sum - other_sum)
```

Let's run it by hand on the first example, where `n = 3`, starting from row 0:

- `i = 0`: main takes `g[0][0] = 4`, so `main_sum = 4`. Other takes `g[0][2] = 7`, so `other_sum = 7`.
- `i = 1`: main takes `g[1][1] = 5`, so `main_sum = 9`. Other takes `g[1][1] = 5` too, so `other_sum = 12`.
- `i = 2`: main takes `g[2][2] = -2`, so `main_sum = 7`. Other takes `g[2][0] = 8`, so `other_sum = 20`.

`7 - 20 = -13`, and without the sign the answer is `13`. It matches.

A wrong turn worth seeing: many people first write the other diagonal as `g[i][n - i]`, because "it goes from `n` down". For `i = 0` that asks for `g[0][3]`, but row 0 has only columns 0, 1 and 2. Java stops with `ArrayIndexOutOfBoundsException`; C++ reads memory that is not ours. **Lesson: check the formula on the first row and the last row. `n - 1 - i` gives column 2 for row 0 and column 0 for row 2, both inside the grid.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are both sums 64-bit (`long long` in C++, `long` in Java)? Yes.
- Is the other cell `g[i][n - 1 - i]`, with the `- 1`? Yes.
- Do we drop the sign at the end with `llabs` or `Math.abs` on the 64-bit difference? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: in each row, which cell each road takes and how the two sums grow.

[[visual:diagonal-difference-dry-run]]

### What is the time complexity?

The loop runs `n` times and does two additions each time, so the time complexity is `O(n)`. Reading the grid still takes `O(n · n)`, which is the bigger part of the program.

### What is the space complexity?

`O(1)` extra: two sums and a loop variable.

### Interesting observations

- A cell `(r, c)` is on the main diagonal when `r == c`, and on the other diagonal when `r + c == n - 1`. These two tests are worth remembering; many grid problems use them.
- For odd `n` the centre cell is in both sums, so it never changes the answer.
- In Python an `int` never overflows, so the type trap does not show up there. It is still good to know the size of the answer.

### Common mistakes

- Writing `g[i][n - i]` and leaving the grid in the very first row.
- Keeping the sums in `int`, which wraps around quietly when the values are big.
- Forgetting the absolute value and printing a negative number.
- Taking `abs` of an `int` difference after it has already overflowed.

### Edge cases our tests check

A single cell, even and odd `n`, a big centre cell that cancels out, every cell 0 or 10^9, both sums negative, a magic square where the answer is 0, and grids where the answer is in the billions.

### Interview follow-ups

- "Print the two sums as well." We already have them; return both.
- "The grid is `n × m`, not square." Then a diagonal has only `min(n, m)` cells, and you must decide which corner each one starts from.

**Reflection links a new idea to an old one: a diagonal is an array hidden inside the grid, and one formula for its column turns it back into a simple loop.**
