## Problem

**Given `t` grounds, each a grid of `n` rows and `m` columns with `a[i][j]` visitors on each plot, find for each ground the largest total a drone can see when it sees its own plot and the 2 whole slanting lines through it.**

```
Input:
1
3 3
1 7 1
3 1 4
1 5 1

Output:
16
```

The drone over the plot with 4 visitors (row 2, column 3) sees 7 up-left of it and 5 down-left of it. Its count is `4 + 7 + 5 = 16`, and no other plot does better. The plot with the most visitors, the 7, only reaches 14.

## Understand The Problem

Let's not jump to code. First let's draw exactly what the drone sees.

Put the drone over the plot `(r, c)`. It looks in 4 slanting directions: up-left, up-right, down-left and down-right. In each direction it keeps going, 1 row and 1 column per step, until it leaves the ground. So it sees **2 whole lines that cross at its own plot**: a line that goes from the top-left to the bottom-right (we will call it a `\` line), and a line that goes from the top-right to the bottom-left (a `/` line). It does **not** see its row or its column. This is the X of the story.

Now the details that decide the output:

- **The plot under the drone is counted once.** It is on both lines, and the statement says every plot is counted once.
- **Lines are cut by the edge.** A line near a corner can be just 1 plot long. On a ground with 1 row, every slanting step leaves the ground, so each plot sees only itself.
- **The ground does not have to be square.** `n` and `m` can be very different, for example 1000 rows and 100 columns.
- **There are `t` grounds in 1 file.** Each one is a fresh problem, and nothing from one ground may leak into the next.
- **Visitors can be 0,** so the answer can be 0, but never negative.

The shape of the solution, before we know it:

```
read t -> for each ground: read the grid -> count for every plot -> print the largest
```

> **Note:** This is a blank-file problem: you write the reading loop for `t` grounds yourself. Read every number of a ground, even when you think you already know the answer, or the next ground will start in the middle of this one.

### Questions about the input

- How many plots in total? **At most 10^5 over the whole file.** One ground may have all of them, as 1 row, 1 column or about 316 x 316.
- How many visitors on a plot? **From 0 to 10^9.** Each value fits in a 32-bit `int`.
- How long can a slanting line be? **At most `min(n, m)` plots.** On a 316 x 316 ground the 2 lines through the centre have 316 plots each.

### Questions about the output

- How big can a count be? **About `2 · min(n, m) · 10^9`.** Even 3 x 3 with 10^9 everywhere gives 5 · 10^9 at the centre, which is more than `2^31 - 1`, about 2.1 · 10^9. So totals must be 64-bit: `long long` in C++, `long` in Java.
- Is there always an answer? **Yes.** Every ground has at least 1 plot.
- Do we print the plot? **No,** only the count. Ties do not matter.

Each of these short answers changes the code: 64-bit totals, careful line lengths at the edges, and fresh arrays for every ground.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

The statement does not tell us the tool. Let's find the clue. The drone sees **whole lines**, and the same line is seen by many drone positions: every plot on a `\` line sees that whole `\` line. When the same total is needed again and again, the S4 habit is to **compute it once and look it up**. So the question becomes: how do we give every slanting line a name, so we can store its total?

Let's work out a few cases by hand first.

**Example 1:** the 3 x 3 ground `1 7 1 / 3 1 4 / 1 5 1` → `16`.

**Why this example?** The best plot is not the plot with the most visitors. A greedy guess, "fly over the busiest plot", gives 14, not 16. It also has lines of length 1, 2 and 3.

**Example 2:** 3 grounds: `1 x 1` with 0, `1 x 4` with `3 1 4 1`, and the `4 x 2` ground `2 9 / 6 1 / 1 3 / 8 2` → `0`, `4`, `18`.

**Why this example?** It reads 3 grounds of different shapes from 1 file. The 1-row ground shows that slanting lines can be just the plot itself. The 4 x 2 ground is taller than it is wide.

**Example 3:** 3 x 3 with 10^9 on every plot → `5000000000`.

**Why this example?** The centre sees 5 plots, and 5 · 10^9 does not fit in a 32-bit `int`. A program with `int` totals prints a wrong, wrapped number.

Let's start from index 0 on Example 1 and count by hand. We use 0-based rows and columns inside the code, so the plot with 4 visitors is `(1, 2)`.

- `(0, 0)` has 1. Its `\` line is `1, 1, 1` (the plots `(0,0), (1,1), (2,2)`). Its `/` line is just itself. Count: `1 + 1 + 1 = 3`.
- `(0, 1)` has 7. Its `\` line is `7, 4`, its `/` line is `7, 3`. Count: `7 + 4 + 3 = 14`.
- `(1, 1)` has 1, the centre. Both lines have 3 plots: `1, 1, 1` and `1, 1, 1`. Count: `1 + 1 + 1 + 1 + 1 = 5`.
- `(1, 2)` has 4. Its `\` line is `7, 4`, its `/` line is `4, 5`. Count: `4 + 7 + 5 = 16`.

The other plots give 3, 15, 3, 12 and 3. The largest is 16.

Observations:

- **Every count is "my `\` line + my `/` line - me".** The plot itself is on both lines, so adding the 2 line totals counts it twice.
- **All plots on 1 line share that line's total.** `(0, 1)` and `(1, 2)` are on the same `\` line, and both use its total 11.
- **A grid has only `n + m - 1` lines of each kind.** A 3 x 3 grid has 5 `\` lines and 5 `/` lines. So there are few totals to store.

### Brute force

The plain way walks out from every plot.

```
best = -1
for every plot (r, c):
    total = a[r][c]
    for each of the 4 directions (dr, dc):
        i = r + dr, j = c + dc
        while (i, j) is on the ground:
            total += a[i][j]
            i += dr, j += dc
    best = max(best, total)
print best
```

It is clearly correct: it adds exactly the plots the statement describes, the centre once. How slow is it? For each plot it walks at most about `2 · min(n, m)` plots. On a 316 x 316 ground that is about `10^5 · 632`, roughly **6 · 10^7 steps**. In C++ that passes, but the brute force is our `brute.py` in Python, where it is far too slow on the big tests. And it is the wrong habit: the same line is walked again by every plot on it. On a `\` line of 316 plots, that line is walked 316 times.

> **Note:** Ask "who else needs this?" When a value (here a line total) is used by many positions, compute it once. That 1 question turns many contest problems from `O(n · m · something)` into `O(n · m)`.

### Optimal

Now the key question: how do we name a slanting line?

Walk along a `\` line: `(0, 0), (1, 1), (2, 2)`. Each step adds 1 to the row and 1 to the column, so **`i - j` stays the same**. Walk along a `/` line: `(0, 2), (1, 1), (2, 0)`. Each step adds 1 to the row and takes 1 from the column, so **`i + j` stays the same**. Different lines have different values. So:

- a `/` line is named by `i + j`, which runs from `0` to `n + m - 2`;
- a `\` line is named by `i - j`, which runs from `-(m - 1)` to `n - 1`.

An array index cannot be negative, so we shift the `\` key by `m - 1`: `i - j + m - 1` runs from `0` to `n + m - 2`. Both arrays have `n + m - 1` boxes.

The plan:

1. 1 pass over the grid: `slash[i + j] += a[i][j]` and `back[i - j + m - 1] += a[i][j]`.
2. A second pass: the count of `(i, j)` is `slash[i + j] + back[i - j + m - 1] - a[i][j]`. Keep the largest.

Let's walk Example 1. The `/` totals, by `i + j = 0, 1, 2, 3, 4`:

```
i + j = 0: (0,0)                 -> 1
i + j = 1: (0,1) (1,0)           -> 7 + 3 = 10
i + j = 2: (0,2) (1,1) (2,0)     -> 1 + 1 + 1 = 3
i + j = 3: (1,2) (2,1)           -> 4 + 5 = 9
i + j = 4: (2,2)                 -> 1
```

The `\` totals, by `i - j + 2 = 0, 1, 2, 3, 4`:

```
i - j + 2 = 0: (0,2)             -> 1
i - j + 2 = 1: (0,1) (1,2)       -> 7 + 4 = 11
i - j + 2 = 2: (0,0) (1,1) (2,2) -> 3
i - j + 2 = 3: (1,0) (2,1)       -> 3 + 5 = 8
i - j + 2 = 4: (2,0)             -> 1
```

Now the plot `(1, 2)` with 4: `slash[3] + back[1] - 4 = 9 + 11 - 4 = 16`. The plot `(0, 1)` with 7: `slash[1] + back[1] - 7 = 10 + 11 - 7 = 14`. Both match the hand count, which is a good self-check of the keys.

**Why is it correct?** Every plot that the drone at `(i, j)` sees is on the `/` line with key `i + j` or on the `\` line with key `i - j`, and every plot on those 2 lines is seen. The 2 lines share exactly 1 plot, `(i, j)` itself, because 2 different slanting directions meet at most once. So the sum of the 2 totals counts every seen plot once, except `(i, j)`, which it counts twice. Subtracting `a[i][j]` once fixes that. Taking the maximum over all plots gives the answer.

Now the tempting wrong turns.

The first is to forget the `- a[i][j]`. On Example 1 the plot `(1, 2)` would get `9 + 11 = 20`, and the program prints 20. **But this gives the wrong answer!** The statement counts every plot once. The lesson: when 2 sets overlap, their sizes add up to more than their union. It is the same "subtract the overlap" rule that the 2D range sum uses.

The second is `int` totals. Each plot fits in an `int`, so it is natural to keep the totals in `int` too. On Example 3 the centre's count is 5 · 10^9, and an `int` wraps it around to 705032704. The rule from this stage: when values add up, check the largest sum, not the largest single value.

The third bites only with many grounds. If the totals are global arrays, filled for ground 1, then ground 2 starts with ground 1's totals still inside. Example 2 hides it if you are lucky, but a test with a big first ground and a tiny second ground shows it at once. Make the arrays fresh for every ground, of size `n + m - 1`.

**C++: 2 passes, fresh 64-bit arrays per ground.**

```cpp
vector<long long> slash(n + m - 1, 0), back(n + m - 1, 0);
for (int i = 0; i < n; i++)
    for (int j = 0; j < m; j++) {
        slash[i + j] += a[i][j];
        back[i - j + m - 1] += a[i][j];
    }
long long best = -1;
for (int i = 0; i < n; i++)
    for (int j = 0; j < m; j++) {
        long long seen = slash[i + j] + back[i - j + m - 1] - a[i][j];
        if (seen > best) best = seen;
    }
cout << best << "\n";
```

The vectors are made inside the loop over grounds, so each ground gets new zeros. Their size, `n + m - 1`, is exactly the number of lines of each kind.

**Java: the same with `long`.**

```java
long[] slash = new long[n + m - 1];
long[] back = new long[n + m - 1];
for (int i = 0; i < n; i++)
    for (int j = 0; j < m; j++) {
        slash[i + j] += a[i][j];
        back[i - j + m - 1] += a[i][j];
    }
long best = -1;
for (int i = 0; i < n; i++)
    for (int j = 0; j < m; j++) {
        long seen = slash[i + j] + back[i - j + m - 1] - a[i][j];
        if (seen > best) best = seen;
    }
out.append(best).append('\n');
```

A new `long[]` in Java is filled with 0. Collect the answers in a `StringBuilder` and print once at the end, because up to 10^4 grounds means up to 10^4 lines.

## Writing The Solution

If the keys and the overlap are clear, this part is short. Sanity checks first:

- Do you read `t`, and then for each ground `n`, `m` and all `n · m` numbers?
- Is the `/` key `i + j` and the `\` key `i - j + m - 1`, both from 0 to `n + m - 2`?
- Do you subtract `a[i][j]` once?
- Are the totals 64-bit?
- Are the arrays new (or cleared) for every ground?
- Does the best start below every possible count? Counts are at least 0, so `-1` (or the first plot's count) is safe.

[[code-tabs]]

All 5 programs do the same 2 passes for each ground. C++, Java and C use 64-bit integers; the C version gets fresh zeroed arrays from `calloc` and frees them after each ground. JavaScript numbers are exact up to 2^53, about 9 · 10^15, so counts of about 2 · 10^14 are safe. Java reads with the `In` reader and prints once from a `StringBuilder`.

## Testing / Reflection

Let's run the code on Example 1 and watch every plot become 2 lookups and 1 subtraction.

[[visual:drone-dry-run]]

The `/` totals are `1 10 3 9 1` and the `\` totals are `1 11 3 8 1`. The counts are 3, 14, 3, 15, 5, 16, 3, 12 and 3. The best jumps to 3, then 14, then 15, then 16, and stays there.

**Time complexity:** O(n · m) per ground, so O(10^5) for the whole file: 1 pass to fill the totals and 1 pass to read them. The brute force walks every line once per plot on it, about 6 · 10^7 steps on a 316 x 316 ground.

**Space complexity:** O(n · m) to hold the grid, plus O(n + m) for the 2 arrays of totals.

Interesting observations:

- **Slanting lines have simple names.** `i + j` for `/`, `i - j` for `\`. The same keys appear in queens problems and in "sort each diagonal".
- **A negative key needs a shift.** `i - j + m - 1` keeps it in `0..n + m - 2`. In Python a negative index does not crash: it quietly counts from the end of the list, so a wrong key can give wrong totals with no error at all.
- **The overlap is 1 plot.** Add 2 totals, subtract the shared plot once.
- **Precompute what many positions share.** The whole speed-up is that 1 line total serves every plot on that line.

How we tested it:

- The brute force, walking all 4 directions, checked every small test.
- Grids of 1 row and 1 column, where each plot sees only itself.
- Wide and tall grids (3 x 5, 4 x 3, 1000 x 100), where a wrong shift (`n - 1` instead of `m - 1`) breaks.
- Grounds with 10^9 everywhere, up to 250 x 250, where `int` totals wrap.
- Files with up to 10^4 grounds, a big ground followed by tiny ones, against arrays that are not cleared.
- Grids where 1 `/` line and 1 `\` line are full of visitors, so the best plot is exactly where they cross.

Common mistakes:

- Counting the centre twice (forgetting `- a[i][j]`). This is the overlap rule from the chapter "2D prefix sums and difference arrays", where a rectangle sum also adds back what it removed twice.
- `int` totals: stage mistake number 1, **overflow**. Each value fits; the sum does not.
- Not clearing global arrays between test cases. This is a multi-test reading mistake, the kind the chapter "Contest skills I" warns about for every blank-file solution.
- Shifting `i - j` by `n - 1` instead of `m - 1`, or making the arrays of size `max(n, m)`. Both work on square grids and fail on others, which is why the tests have wide and tall grounds. This is an **off-by-one / index range** mistake, close cousin of the window bound mistakes.
- Walking the 4 directions for every plot in Python: correct but slow. The chapter "Matrix patterns" taught the `i + j` / `i - j` keys exactly to avoid it.

Related problems in this ladder: `quarter-turn-board-repaint` (another grid where you group cells and decide per group), `same-house-neighbour-queries` (count once, answer many questions), and `telegraph-retries-letter-count` (count how often each position is used, then multiply).

Interview follow-ups:

- **What if the drone also sees its row and column?** Add 2 more arrays, row totals and column totals, and subtract the centre 3 times in total instead of once: 4 lines meet at the plot.
- **What if visitors can be negative?** The keys stay the same; start the best at the first plot's count (or the smallest 64-bit value), not at -1 or 0.
- **What if the lens reaches only `k` plots in each direction?** A whole line total is too much. Keep a prefix sum along each slanting line, and take a range of it: `k` plots up-left to `k` plots down-right.
- **What if the organisers fly 2 drones and a plot seen by both is counted once?** Then you need the best pair, and the overlap of 2 X shapes depends on the colours of a chessboard: plots with `i + j` even and odd never share a slanting line. That is a well-known harder follow-up.

**Revision card:** `/` line key `i + j`, `\` line key `i - j + m - 1`; fill both totals in 1 pass; count = `slash[i + j] + back[i - j + m - 1] - a[i][j]`; 64-bit; fresh arrays per ground; O(n · m).

**When many positions share the same whole line, give the line a name, store its total once, and remember to take off the 1 plot where 2 lines cross.**
