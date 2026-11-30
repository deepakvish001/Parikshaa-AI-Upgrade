## Problem

**We get a map with `n` rows of `m` characters, each `#` (a tree) or `.` (empty). We must return the number of `#` cells from `countHash(g)`, and the row with the most `#` cells, counting from 1 and taking the first row on a tie, from `bestRow(g)`.**

```text
Input                Output
3 5                  7 2
#.#..
.###.
#...#
```

The rows have 2, 3 and 2 trees, so there are 7 trees in all, and row 2 has the most.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Each answer can change the loop, the data type or an edge case.

Let's break the statement into its **key parts**:

- We get `n` and `m`, then `n` lines. **Each line is a string of `m` characters**, with no spaces. So each row is read as one word, and `g[r][c]` is one character.
- We must **return two numbers** from two functions: the count of `#` in the whole grid, and the best row.
- The best row is counted **from 1**, but our loops count from 0. So we will return `best + 1`.
- On a **tie, the first row wins**. If there are no trees at all, every row ties with 0, so the answer row is 1.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int countHash(const vector<string>& g) {
    int total = 0;
    // add 1 for every '#'
    return total;
}

int bestRow(const vector<string>& g) {
    int best = 0;
    int bestCount = -1;
    // count each row and keep the best one
    return best + 1;
}
```

The shape already shows two decisions: the answer is `best + 1`, and `bestCount` starts at `-1`. Let's see why.

### Questions about the grid

- Can the grid be empty? **No**. There is at least 1 row and 1 plot.
- How big can it be? **Up to 500 rows and 500 plots in a row.**
- Which characters can appear? **Only `#` and `.`.**

### Questions about the counts

- How big can the total be? **At most 500 · 500 = 250000.** An `int` is plenty.
- Can a row have no tree? **Yes**. A row count can be 0.
- Why start `bestCount` at `-1`? **Every real count is at least 0, so row 0 always beats `-1` and becomes the first best.**

### Questions about the output

- Two numbers on one line: the total, then the row number. The harness prints them.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
3 5
#.#..
.###.        ->  7 2
#...#
```

**Why this example?** One row is clearly the best, and it is in the middle. A program that only looks at the first or the last row fails here.

```text
4 3
#.#
.#.
##.          ->  5 1
...
```

**Why this example?** Rows 1 and 3 tie with 2 trees. The answer is the first of them, so a program that lets a later row replace an equal one prints 3 and is wrong.

```text
3 4
....
....         ->  0 1
....
```

**Why this example?** There is no tree at all. The total is 0, and all rows tie with 0, so the answer row is 1. This is why `bestCount` must start below 0.

We will use the first example for our hand run.

Some observations:

- `g[r][c] == '#'` is the whole test. There are no numbers to read in the grid.
- The total and the row counts use the same double loop; only what we do with the count changes.
- "First on a tie" means: **change the best only when the new count is strictly bigger**.

### Brute force

The most direct idea for the best row: count every row into a list, then try each row and check it against all the others.

```python
for r in range(n):
    ok = True
    for s in range(n):
        if counts[s] > counts[r] or (s < r and counts[s] == counts[r]):
            ok = False
    if ok:
        answer = r + 1
        break
```

This is correct: the first row that no other row beats, and that no earlier row equals, is the answer. But for each row it looks at every other row, which is `n · n` checks on top of the counting. We can keep the best while we go.

### Optimal

Walk the rows once. Count the trees of row `r`. If that count is strictly bigger than the best so far, remember the count and the row.

```python
def best_row(g):
    best = 0
    best_count = -1
    for r in range(len(g)):
        cnt = 0
        for c in range(len(g[r])):
            if g[r][c] == "#":
                cnt += 1
        if cnt > best_count:
            best_count = cnt
            best = r
    return best + 1
```

`count_hash` is the same double loop with one counter for the whole grid.

Let's run `best_row` by hand on the first example, starting from row 0:

- `r = 0`: the row is `#.#..`, so `cnt = 2`. `2 > -1`, so `best = 0` and `best_count = 2`.
- `r = 1`: the row is `.###.`, so `cnt = 3`. `3 > 2`, so `best = 1` and `best_count = 3`.
- `r = 2`: the row is `#...#`, so `cnt = 2`. `2 > 3` is false, so nothing changes.

We return `best + 1 = 2`. With the total of 7, the output is `7 2`, which matches.

A wrong turn worth seeing: it feels safe to write `cnt >= best_count`, "bigger or equal is still the best". On the second example, row 0 has 2 trees and becomes the best. Then row 2 also has 2, and `2 >= 2` is true, so row 2 replaces row 0, and we print 3 instead of 1. **Lesson: the comparison decides who wins a tie. Strict `>` keeps the first; `>=` keeps the last.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we compare with `'#'`, the tree, and not with `'.'`? Yes.
- Does `bestCount` start at `-1`, so an all-empty map still gives row 1? Yes.
- Is the update `cnt > bestCount`, strict? Yes.
- Do we return `best + 1`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch `bestRow` on the first sample: the count of each row, and when the best changes.

[[visual:count-hash-dry-run]]

### What is the time complexity?

Each function looks at every one of the `n · m` cells once, so the time complexity is `O(n · m)`, the same as reading the map.

### What is the space complexity?

`O(1)` extra: a few counters, besides the grid itself.

### Interesting observations

- Both answers can come from one pass: add `cnt` to the total in the same loop that finds the best row. Two functions keep each job simple to read.
- Starting `bestCount` at `-1` is the same trick as starting a maximum at a value smaller than any real value. Starting at the first row's count also works.
- In C++ and Python a row is a string, and `g[r][c]` is a character. In Java we turn each row into a `char[]` with `toCharArray()`.

### Common mistakes

- Using `>=`, which picks the last tied row.
- Printing `best` instead of `best + 1`.
- Counting `'.'` instead of `'#'`.
- Starting `bestCount` at 0 together with `>=`, or forgetting the all-empty map.

### Edge cases our tests check

A single plot, a map with no tree, a map full of trees, ties between all rows, a best row at the very end, a single row, a single column, and big maps where many rows tie.

### Interview follow-ups

- "Also find the column with the most trees." Count down each column instead of along each row, with the same strict `>`.
- "On a tie, print every tied row." First find `bestCount`, then walk the rows again and print each row whose count equals it.

**Reflection links a new idea to an old one: a grid of characters is just an array of strings, and finding the best row is the same running maximum we used on a simple array.**
