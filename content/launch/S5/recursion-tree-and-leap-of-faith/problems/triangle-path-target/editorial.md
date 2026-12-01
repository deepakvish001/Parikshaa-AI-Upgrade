## Problem

**A triangle has `r` rows of digits. A path starts at the top and steps to the lower-left or lower-right neighbour on every row until the bottom. Count the paths whose numbers add up to exactly `S`. Write it as a recursive function `ways(row, col, need)`.**

```text
Input          Output
2              2
3 9            1
3
1 4
5 2 0
2 7
4
3 9
```

The first triangle has 4 paths with sums `3 + 1 + 5 = 9`, `3 + 1 + 2 = 6`, `3 + 4 + 2 = 9` and `3 + 4 + 0 = 7`. Two of them make 9. The second has paths `4 + 3 = 7` and `4 + 9 = 13`, so one path makes 7.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For a counting problem the first question is "what exactly counts as one answer?", and the second is "how many candidates are there?"

Let's break the statement into its **key parts**:

- The path **starts at the top** cell and **ends on the bottom row**. It visits exactly one cell per row.
- From cell `col` of a row, the path goes to cell **`col`** or cell **`col + 1`** of the next row. With cells numbered from 0 on the left, these are the lower-left and the lower-right neighbours.
- We count paths whose sum is **exactly** `S`, not at least `S`.
- Two paths are **different** if they use a different cell somewhere, even if their sums are equal.
- The **bottom number counts** too.
- `ways` must be **recursive**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long ways(int row, int col, int need) {
    // take the number at (row, col)
    // base case: the bottom row, the path ends here
    // recursive case: count the paths through the two cells below
}
```

We don't know every line yet. But we know it takes a cell and an amount still to collect, returns a count of paths, and calls itself on the cells below.

### Questions about the input

- Can `r` be 1? **Yes.** Then there is one path, the top number alone.
- Can a number be 0? **Yes.** Zeros make many paths have the same sum.
- Can `S` be 0? **Yes.** Then only paths of zeros count.
- Can `S` be bigger than any path? **Yes**, up to 200, while a path is at most `9 · 18 = 162`. Then the answer is 0.
- How many rows? **Up to 18.**
- How many triangles? **Up to 5.**

### Questions about the answer

- How many paths are there? **`2^(r−1)`**: one choice, left or right, on each of the `r − 1` steps down. For `r = 18` that is `131072`.
- Can the answer be 0? **Yes.** Can it be all paths? **Yes**, when every path has the same sum, for example a triangle of zeros and `S = 0`.
- Does the answer fit in an `int`? **Yes**, at most `131072`. We still use `long long` for counts out of habit; it costs nothing.

> **Note:** "How many candidates are there?" decides the method. Here the answer, `2^17`, is small enough to try **every** path. With 60 rows it would not be, and you would need a new idea. Always do this count before you choose.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
r = 1, S = 5, triangle: 5   ->  1
```

**Why this example?** It is the smallest triangle. The top cell is also the bottom cell, so the path ends at once, and its number must be counted. It is our base case in its purest form.

```text
r = 3, S = 9, triangle: 3 / 1 4 / 5 2 0   ->  2
```

**Why this example?** It has 4 paths, two that hit the target and two that miss it, one below and one above. It is the first sample, and we will run it by hand.

```text
r = 4, S = 0, triangle of zeros   ->  8
```

**Why this example?** Every path has the same sum, so every one of the `2^3 = 8` paths counts. It shows that the answer can be as big as the number of paths, and that two paths with the same numbers are still two paths.

Some observations:

- After the path takes the top number `a`, it still needs `S − a`. And the rest of the path is a path in a **smaller triangle**: the one that starts at the lower-left cell, or the one that starts at the lower-right cell.
- These two smaller triangles **overlap**: in the first sample, the cell `2` in the middle of the bottom row belongs to both. But a path picks one side at its first step, so no path is counted on both sides.
- The count of paths from a cell depends on only two things: **the cell** and **how much is still needed**.

### Brute force

The most direct idea is to list every path. A path is fixed by its `r − 1` choices, left or right. So write the choices as the bits of a number from `0` to `2^(r−1) − 1`: bit `k` tells whether step `k + 1` goes right.

```python
count = 0
for mask in range(1 << (r - 1)):
    col = 0
    total = tri[0][0]
    for row in range(1, r):
        if mask >> (row - 1) & 1:
            col += 1
        total += tri[row][col]
    if total == s:
        count += 1
```

It is correct: every mask is one path, and every path is one mask. Its time is `2^(r−1)` paths times `r` steps each. For five triangles of 18 rows, that is about `5 · 131072 · 17 ≈ 1.1 · 10^7` steps. We measured it: about 1.5 seconds in Python. It passes, but it walks the top of the triangle again for every single path.

### Optimal

Let's use the **leap of faith**. Suppose `ways(row + 1, c, x)` already returns the number of paths from cell `(row + 1, c)` down to the bottom that add up to `x`. We do not follow those paths. We only ask how to combine.

Stand on cell `(row, col)` with `need` still to collect. Take its number `a = tri[row][col]`. Now `need − a` is left.

- **Base case:** `row` is the bottom row. The path ends here. It counts as **one** path if `need − a == 0`, and as zero paths otherwise.
- **Recursive case:** the path goes on through the lower-left cell or the lower-right cell, and the two groups of paths do not overlap. So

```text
ways(row, col, need) = ways(row + 1, col,     need − a)
                     + ways(row + 1, col + 1, need − a)
```

The answer for the triangle is `ways(0, 0, S)`.

Let's run it by hand on the first sample, from the top cell, and draw the recursion tree. Each line is one call; the arrow shows what a bottom call returns:

```text
ways(0,0,9)  cell 3, 6 left
├── ways(1,0,6)  cell 1, 5 left
│   ├── ways(2,0,5)  cell 5, 0 left  -> 1
│   └── ways(2,1,5)  cell 2, 3 left  -> 0
└── ways(1,1,6)  cell 4, 2 left
    ├── ways(2,1,2)  cell 2, 0 left  -> 1
    └── ways(2,2,2)  cell 0, 2 left  -> 0
```

On the way back up: `ways(1,0,6)` returns `1 + 0 = 1`, `ways(1,1,6)` returns `1 + 0 = 1`, and `ways(0,0,9)` returns `1 + 1 = 2`. That matches the answer.

Now let's list the stack frames in the order they live, for the left half:

```text
ways(0,0,9)  takes 3, needs 6 more, calls ways(1,0,6)
  ways(1,0,6)  takes 1, needs 5 more, calls ways(2,0,5)
    ways(2,0,5)  bottom: 5 - 5 = 0, returns 1
  ways(1,0,6)  left gave 1, calls ways(2,1,5)
    ways(2,1,5)  bottom: 5 - 2 = 3, returns 0
  ways(1,0,6)  returns 1 + 0 = 1
ways(0,0,9)  left gave 1, calls ways(1,1,6)
```

At no moment are more than 3 frames alive: one per row. So the **depth** is `r`, at most 18. The stack is never a problem here. What grows is the **number of calls**.

#### Counting the calls

The recursion tree tells us the cost. Every call that is not on the bottom row makes exactly two calls. So:

- level 0 of the tree has 1 call (the top cell),
- level 1 has 2 calls,
- level `k` has `2^k` calls,
- level `r − 1`, the bottom row, has `2^(r−1)` calls. These are the **leaves**, one per path.

The total is `1 + 2 + 4 + ... + 2^(r−1) = 2^r − 1`. For the first sample that is `2^3 − 1 = 7` calls, the seven lines of the drawing. For `r = 18` it is `262143` calls, and for five such triangles `1310715` calls.

**Time = (number of calls) × (work per call).** Each call does a subtraction, a comparison and at most one addition, so `O(1)`. The time complexity is `O(2^r)` per triangle. We measured our Python reference on five triangles of 18 rows: about 0.15 seconds on our machine, far inside the limit of 3 seconds.

#### A second hand run: the triangle of zeros

Let's check the counting on the second sample's first triangle, 4 rows of zeros with `S = 0`. Every cell has `a = 0`, so `need` stays 0 all the way down, and every bottom call returns 1. Let's write, for each cell, the number that its call returns, row by row from the bottom:

```text
row 3:   1   1   1   1      bottom calls: 0 - 0 = 0, so each returns 1
row 2:     2   2   2        each adds its two lower neighbours: 1 + 1
row 1:       4   4          2 + 2
row 0:         8            4 + 4
```

The top returns 8, the number of paths. But be careful: this table shows what **each cell** returns, not how many calls there are. The middle cells of row 2 and row 3 are reached from two cells above, so they are called more than once. The recursion tree still has `2^4 − 1 = 15` calls: 1 + 2 + 4 + 8. The table has only 10 cells. The difference, 5 calls, is repeated work. In this small triangle it is nothing; in a big one, most calls are repeats.

#### Why the two counts simply add

Is it safe to add the left count and the right count? Two things must hold. **No path is counted twice:** every path takes exactly one first step, left or right, so it belongs to exactly one of the two groups. **No path is missed:** every path that starts at `(row, col)` and is not yet at the bottom must take some first step, so it is in one of the groups. A split with both properties is a partition, and the size of a partition is the sum of the sizes of its parts. This small argument is behind every "count by the first choice" recursion you will write.

Notice that this is **less** work than the brute force, although both try every path. The brute force walks all `r` cells for each of the `2^(r−1)` paths. The recursion walks each **shared beginning** of paths only once: the top cell is visited once, not `131072` times.

#### Wrong turns

Three mistakes are worth seeing; each one passes some tests.

**Wrong turn 1: "at least" instead of "exactly".** At the bottom, it is easy to write `return 1 if left_over <= 0 else 0`, thinking "the path has collected enough". On the second triangle of the first sample, the path `4 + 9 = 13` leaves `7 − 13 = −6`, and it is counted. The answer becomes 2 instead of 1. **Lesson: read the comparison in the statement word by word. "Exactly `S`" is `== 0`, and nothing else.**

**Wrong turn 2: the wrong neighbours.** In a centred drawing, the lower-left neighbour of a number seems to be "one to the left". So someone writes `ways(row + 1, col − 1, ...)` and `ways(row + 1, col, ...)`. Column `−1` crashes, so they add a check `if col < 0: return 0`. Now it runs, but it walks the wrong cells: from column 0 it can only go to column 0, so it follows only the left edge. On the first sample it counts `3 + 1 + 5` and nothing else: 1 instead of 2. **Lesson: when you store a triangle left-aligned in arrays, the cells below `(row, col)` are `(row + 1, col)` and `(row + 1, col + 1)`. Check the indices on a small drawing before you trust a picture.**

**Wrong turn 3: checking one row too early.** Another way to write the base case is: "on the bottom row, return 1 if `need == 0`". But on the bottom row, `need` is what is still needed **before** taking the bottom number. The check runs one row too early, so the last row's value is never added. On the first sample the sums become `3 + 1 = 4`, `4`, `7` and `7`, and none is 9: it prints 0. On a triangle whose bottom row is all zeros it happens to work, which is why it can survive a quick test. **Lesson: decide what `need` means ("still needed, including this cell") and keep that meaning in every line, the base case too.**

Let's recap:

1. A path from a cell is the cell plus a path from one of the two cells below.
2. `ways(row, col, need) = ways(row + 1, col, need − a) + ways(row + 1, col + 1, need − a)`, with the bottom row as the base case: `1` if `need == a`.
3. The recursion tree has `2^(r−1)` leaves and `2^r − 1` calls, so the time is `O(2^r)`, fine for `r ≤ 18`.
4. The depth is only `r`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the bottom call take away its own number before it checks? Yes: `left_over = need − tri[row][col]` comes first.
- Does it check **exactly** zero? Yes, `left_over == 0`.
- Are the neighbours `col` and `col + 1`? Yes.
- Does the top call start at `(0, 0)` with `need = S`? Yes.
- Is a triangle with one row handled? Yes: the top cell is on the bottom row, so the base case answers at once.
- Do we reset the triangle for each new test? Yes, it is read again for every triangle.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step. Every bottom call checks what is left; every other call adds the counts of its two lower neighbours.

[[visual:triangle-dry-run]]

### What is the time complexity?

The recursion tree has `2^r − 1` calls and each does `O(1)` work, so the time complexity is `O(2^r)` per triangle. With at most 5 triangles of 18 rows, that is at most `1310715` calls in all. The brute force over bitmasks is `O(2^(r−1) · r)`, about 8 times more steps for `r = 18`.

### What is the space complexity?

The triangle takes `O(r^2)` numbers. The stack holds one frame per row, so `O(r)`, at most 18 frames.

### Interesting observations

- The recursion tree of this problem is a **full binary tree**: `2^(r−1)` leaves, one per path, and `2^r − 1` nodes. Counting its nodes gave us the running time directly.
- The depth is tiny and the width is huge. This is the opposite of a long chain, where the depth is the danger.
- Many calls ask the **same question**. Cell `(2, 1)` is reached from both cells above it; in a bigger triangle the same cell with the same `need` is asked about many times. Remembering those answers would make the work polynomial instead of exponential. That idea has a name you will learn soon; for `r ≤ 18` we don't need it.
- Splitting the count by "the first step goes left or right" is the key move. The two groups share no path, so their counts simply add.

### Common mistakes

- Counting `sum ≥ S` instead of `sum == S`.
- Neighbours `col − 1` and `col` in a left-aligned array.
- Checking `need == 0` on the bottom row before taking the bottom number.
- Forgetting that `r = 1` is a full triangle with one path.
- Reading the rows wrongly: row `i` has `i` numbers, not `r`.

### Edge cases our tests check

One-row triangles, triangles where only the left edge or only the right edge hits the target, triangles where only the bottom row decides, triangles where every path has the same sum (all count or none do), targets that no path reaches, `S = 0` with zeros, 18 rows of nines with `S = 162` and `S = 161`, and the largest answer, `131072`.

### Interview follow-ups

- "Print one path that hits the target." When a call returns a non-zero count, step into a side that returned non-zero and record the cell.
- "What if `r` were 60?" Then `2^59` paths is far too many. Notice that `ways` depends only on `(row, col, need)`: at most `60 · 60 · 541` different questions. Storing each answer once is the fix, and you will meet it as its own topic.
- "Find the largest path sum instead." Replace `+` of counts by `max` of sums: the same recursion tree, a different combine.

**Reflection links a new idea to an old one: the leap of faith wrote the recursion in two lines; drawing its recursion tree, `2^(r−1)` leaves and `2^r − 1` calls, told us before running it that it would be fast enough.**
