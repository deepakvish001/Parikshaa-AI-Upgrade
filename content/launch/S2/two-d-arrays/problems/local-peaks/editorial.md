## Problem

**We get a map of heights as a grid with `n` rows and `m` columns. We must count the cells that are strictly higher than every neighbour they have, in a function `countPeaks(g)`.**

```text
Input                Output
3 4                  3
-2 -5 4 4
-7 -9 1 0
-3 -8 2 6
```

The corners `-2`, `-3` and `6` beat all their neighbours. The two cells with height `4` touch each other, so neither of them is a peak.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Each answer can change the loop, the data type or an edge case.

Let's break the statement into its **key parts**:

- We get `n` and `m`, then `n` lines of `m` heights. Line `r` is row `r` of the map.
- The **neighbours** of a cell are the cells just **above, below, left and right**. Only 4, never the corners around it.
- A neighbour **outside the map does not exist**. It is not 0, it is not anything: we simply do not look at it.
- A peak is **strictly bigger** than every neighbour. If one neighbour has the same height, the cell is not a peak.
- We **return one number**, the count. The harness prints it.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int countPeaks(const vector<vector<int>>& g) {
    int n = g.size();
    int m = g[0].size();
    int peaks = 0;
    // for every cell: check its neighbours inside the map
    return peaks;
}
```

We don't know the inside of the loops yet. But we know what goes in (the grid), what comes out (one count), and that the count starts at 0.

### Questions about the map

- Can the map be empty? **No**. There is at least 1 cell.
- How big can it be? **Up to 500 rows, 500 columns, and at most 10^5 cells.**
- Can the map be a single row or a single column? **Yes**. Then each cell has at most 2 neighbours.

### Questions about the heights

- Can a height be negative? **Yes**. A spot below the lake has a negative height.
- Can a height be 0? **Yes**. A spot at the lake level.
- Can two neighbours have the same height? **Yes**. And then neither of them is a peak.

> **Note:** "Can a value be negative?" decides how we treat a missing neighbour. If every height were positive, pretending the outside is 0 would work by luck. With negative heights it breaks.

### Questions about the output

- One number. It can be 0 (a flat map) and it can be as big as about half of the cells (a chessboard pattern).

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
3 4
-2 -5 4 4
-7 -9 1 0
-3 -8 2 6    ->  3
```

**Why this example?** It has negative peaks on the edge, a tie between two high cells, and a peak in a corner. Almost every trap of this problem is in it.

```text
1 1
7            ->  1
```

**Why this example?** One cell has no neighbours at all. "Bigger than every neighbour" is true when there are none, so it is a peak.

```text
2 3
5 5 5
5 5 5        ->  0
```

**Why this example?** A flat map. Every cell ties with its neighbours, so the answer is 0. A check with `>=` would count all 6 cells.

We will use the first example for our hand run. It is small enough to keep in our head, and it has all three kinds of cells: a peak, a cell beaten by a higher neighbour, and a cell beaten by a tie.

Some observations:

- The 4 neighbours of `(r, c)` are `(r - 1, c)`, `(r + 1, c)`, `(r, c - 1)` and `(r, c + 1)`.
- A neighbour `(nr, nc)` is inside the map only when `0 <= nr < n` and `0 <= nc < m`.
- One higher-or-equal neighbour is enough to reject a cell. We can stop checking as soon as we find it.

### Brute force

The most direct idea: for each cell, walk over **every** cell of the map and keep the ones that are exactly one step away. Two cells are one step apart when `abs(r - r2) + abs(c - c2) == 1`.

```python
for r in range(n):
    for c in range(m):
        ok = True
        for r2 in range(n):
            for c2 in range(m):
                if abs(r - r2) + abs(c - c2) == 1 and g[r2][c2] >= g[r][c]:
                    ok = False
        if ok:
            peaks += 1
```

This is correct, and it never reads outside the map, because it only visits real cells. But each of the `n · m` cells walks all `n · m` cells again. With 10^5 cells that is 10^10 steps. Far too slow.

### Optimal

We already know where the neighbours are, so we go straight to them. This is the **dr/dc pattern** from the lesson: two small arrays hold the 4 directions.

```python
dr = [-1, 1, 0, 0]
dc = [0, 0, -1, 1]

def count_peaks(g):
    n = len(g)
    m = len(g[0])
    peaks = 0
    for r in range(n):
        for c in range(m):
            is_peak = True
            for k in range(4):
                nr = r + dr[k]
                nc = c + dc[k]
                if nr < 0 or nr >= n or nc < 0 or nc >= m:
                    continue
                if g[nr][nc] >= g[r][c]:
                    is_peak = False
                    break
            if is_peak:
                peaks += 1
    return peaks
```

Let's run it by hand on the first example, starting from cell `(0, 0)`:

- `(0, 0)`, height `-2`. Up `(-1, 0)`: outside, skip. Down `(1, 0)`: `-7 < -2`. Left `(0, -1)`: outside, skip. Right `(0, 1)`: `-5 < -2`. A peak, `peaks = 1`.
- `(0, 1)`, height `-5`. Up is outside. Down `(1, 1)`: `-9`, fine. Left `(0, 0)`: `-2 >= -5`. Not a peak, stop.
- `(0, 2)`, height `4`. Down is `1`, left is `-5`, right `(0, 3)` is `4`, and `4 >= 4`. Not a peak.
- `(0, 3)`, height `4`. Down is `0`, left `(0, 2)` is `4`. Not a peak.
- Row 1: every cell has a higher cell above it. No peaks.
- `(2, 0)`, height `-3`. Up is `-7`, right is `-8`. Down and left are outside. A peak, `peaks = 2`.
- `(2, 1)` loses to `-3` on its left, and `(2, 2)` loses to `6` on its right.
- `(2, 3)`, height `6`. Up is `0`, left is `2`. A peak, `peaks = 3`.

The answer is `3`, which matches.

A wrong turn worth seeing: it is tempting to say "outside the map, the height is 0" and compare with 0 instead of skipping. On our example the corner `-2` then meets a fake neighbour of height `0`, and `0 >= -2`, so it is rejected. The same happens to `-3`. The answer becomes `1`. **Lesson: a missing neighbour is skipped, never given a made-up value. A made-up value is a hidden assumption about the data.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the bounds check test all four sides: `nr < 0`, `nr >= n`, `nc < 0`, `nc >= m`? Yes.
- Does it use `n` for rows and `m` for columns? Yes.
- Is the comparison `>=`, so that a tie rejects the cell? Yes.
- Is `is_peak` set back to true for every new cell? Yes, at the start of the cell.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, cell by cell: which neighbour rejects a cell, and when `peaks` grows.

[[visual:local-peaks-dry-run]]

### What is the time complexity?

Each cell looks at most at 4 neighbours, so the time complexity is `O(n · m)`. Reading the map is also `O(n · m)`.

### What is the space complexity?

`O(1)` extra: a few variables and the two small direction arrays. The map itself is the input.

### Interesting observations

- The bounds check is what makes edge cells special. With it, a corner simply has 2 neighbours and the rest of the code does not care.
- `break` is safe here because one bad neighbour is enough. It does not change the answer, it only saves work.
- Two cells next to each other can never both be peaks: one of them is at least as high as the other.

### Common mistakes

- Giving a missing neighbour the height 0. It fails as soon as a peak on the edge is 0 or negative.
- Using `>` in the reject check instead of `>=`. Then a cell that ties with a neighbour is counted.
- Checking only `nr >= 0` and `nc >= 0` and forgetting the right and bottom edges. In Java that throws `ArrayIndexOutOfBoundsException`; in C++ it quietly reads garbage.

### Edge cases our tests check

A 1 × 1 map, a single row, a single column, a flat map, ties between the two highest cells, negative and zero peaks on the edges, a chessboard with many peaks, and maps with 10^5 cells.

### Interview follow-ups

- "Count the lowest points instead." Flip the comparison: a cell is a pit when every neighbour is strictly higher.
- "Use all 8 neighbours, with the corners." Add the 4 diagonal moves to `dr` and `dc` and loop `k` up to 7.

**Reflection links a new idea to an old one: the 4-neighbour loop is the same bounds check we use for an array index, done in two directions at once.**
