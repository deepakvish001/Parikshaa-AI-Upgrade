## Problem

**Each lab is a grid of `0`s and `1`s where every row is some `0`s followed by some `1`s. Return the bench number (counting from 1) of the row with the most `1`s, the first such row on a tie, or `-1` if the grid has no `1` at all.**

```text
Input          Output
1              2
4 5
0 0 0 1 1
0 1 1 1 1
0 0 1 1 1
0 1 1 1 1
```

The benches have `2`, `4`, `3` and `4` working sockets. Benches 2 and 4 share the most, and bench 2 comes first, so the answer is `2`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later. This problem looks like "find the biggest row sum", and it is, but it hides three small rules and one gift. The rules decide whether the answer is right. The gift decides how fast we can be.

> **Note:** In an interview, ask your questions before you write code. For any "which one is the biggest" question, the same three questions come up: what happens on a tie, what if nothing qualifies, and how are the answers numbered?

Let's break the statement into its **key parts**:

- The input has **many labs** (`t` test cases). Each lab is its own grid with its own `n` and `m`.
- Each lab is an `n × m` grid of **only `0` and `1`**.
- Every row is **sorted**: all its `0`s come first, then all its `1`s. This is the gift.
- We return a **bench number counted from 1**, not the index `i`. This is important: row `i` in code is bench `i + 1`.
- On a tie we return the **first** bench, the smallest number.
- If the grid has **no `1` at all**, we return **`-1`**. Not `0`, and not `1`.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int rowWithMostOnes(const vector<vector<int>>& g) {
    int best = -1;   // "no bench yet"
    // look at the rows, update best
    return best;     // a bench number 1..n, or -1
}
```

We don't know the body yet. But we know what goes in (one lab), what comes out (one number), and that `-1` is a natural start, because it is the answer when nothing is found.

### Questions about the labs

- How many labs? **Up to 10^4.**
- How many cells in total? **At most 3·10^5** over all labs together. So reading every cell is fine.
- Can `n` or `m` be 1? **Yes**. A lab can be a single bench, or every bench can have a single socket.

### Questions about the cells

- Which values? **Only `0` and `1`.**
- Are the rows sorted? **Yes**: `0`s then `1`s. So a row like `0 1 0 1` never appears.
- Can a row be all `0`s? **Yes**. All `1`s? **Yes**.
- Can the whole grid be `0`s? **Yes**, and then the answer is `-1`.

### Questions about the output

- One line per lab, in the input order.
- The answer is between `1` and `n`, or exactly `-1`.
- On a tie, the smallest bench number.

> **Note:** Each answer above is a trap that one of our tests checks. A tie breaks code that uses `>=`. An all-zero lab breaks code that starts `best` at `0`. And forgetting `+ 1` gives answers that are all one too small.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
0 0 0 1 1
0 1 1 1 1
0 0 1 1 1
0 1 1 1 1      ->  2
```

**Why this example?** It has different counts (`2`, `4`, `3`, `4`), the best count appears twice, and the best row is neither the first nor the last. It is small enough to keep in our head and has every case of the tie rule.

```text
0 0 0
0 0 0          ->  -1
```

**Why this example?** There is no `1` at all. Any code that starts `best` at `0`, or at bench `1`, prints a bench that has nothing.

```text
0 0 1
0 0 1
1 1 1          ->  3
```

**Why this example?** The winner is the very last row. Code that stops early, or loops to `n - 1` by mistake, misses it.

```text
1 1
1 1
1 1            ->  1
```

**Why this example?** Every row is full and every row ties. The answer is the first bench, `1`.

We will use the first example for our hand runs. It has a tie, a middle winner, and rows that grow and shrink.

Some observations:

- The number of `1`s in a row is the **row sum**, because every cell is `0` or `1`. So the simple idea is the row sum pattern from the lesson.
- Because a row is sorted, its `1`s are one block at the right end. If the first `1` is at column `p`, the row has `m - p` ones.
- So **"more `1`s" means "the block starts further left"**. Comparing rows is the same as comparing where their `1`s start.
- We must read every cell anyway, because the input gives all of them. But the **search** after reading can be much shorter than `n · m`.

### Brute force

The most natural first idea: for each row, count its `1`s. Keep the best row so far and its count. Only a **strictly bigger** count replaces the best, so that a tie keeps the earlier row.

```python
def row_with_most_ones(g):
    best = -1
    best_count = 0
    for i in range(len(g)):
        ones = 0
        for x in g[i]:
            ones += x
        if ones > best_count:
            best = i + 1
            best_count = ones
    return best
```

Let's run it by hand on the first example, starting from row 0:

- `i = 0`: `ones = 2`. Is `2 > 0`? Yes. `best = 1`, `best_count = 2`.
- `i = 1`: `ones = 4`. Is `4 > 2`? Yes. `best = 2`, `best_count = 4`.
- `i = 2`: `ones = 3`. Is `3 > 4`? No.
- `i = 3`: `ones = 4`. Is `4 > 4`? No. The tie keeps bench 2.

We return `2`. Correct. Look at what the start values do for us. `best_count = 0` means a row with no `1`s can never become the best, since `0 > 0` is false. And if no row ever wins, `best` is still `-1`, which is exactly the "no `1`" answer. One start value covers two rules.

How fast is it? Each lab costs `n · m` steps, and the sum of `n · m` is at most `3·10^5`. That is tiny. **This solution is fully accepted.** In a contest, this is the one to write first.

But it does not use the gift at all. It would give the same answer if the rows were not sorted. When a problem gives you a property and you do not use it, an interviewer will almost always ask: "can you use the fact that the rows are sorted?"

### Optimal

Let's use the gift. Think about the best row so far, and say its `1`s start at column `j`. So it has `m - j` ones, and its cells `j`, `j + 1`, ..., `m - 1` are all `1`.

Now a new row `i` arrives. When can it beat the best? Only if it has **more** than `m - j` ones. That means its block of `1`s must start **left of `j`**. And because the row is sorted, that happens exactly when its cell at column `j - 1` is a `1`.

So for the new row we look at one cell, `g[i][j - 1]`:

1. **It is `0`.** Then the row's block starts at `j` or later. It has at most `m - j` ones: equal or fewer. It cannot beat the best, and on equal the earlier row must stay. We skip the row after **one** look.
2. **It is `1`.** Then the row has more ones. We find exactly how many by walking left: while the cell left of `j` is `1`, move `j` one step left. When we stop, the row's `1`s start at `j`. This row is the new best.

Let's recap what we found:

1. A row can only win if it has a `1` just left of the current `j`.
2. If it wins, `j` moves **left**, never right.
3. A tie never moves `j`, so the earlier row stays the best for free.

At the start there is no best row. We can pretend the best row has zero ones, which means `j = m`: the "block" starts past the last column. Then the first row with any `1` will have `g[i][m - 1] = 1` and win.

In pseudocode:

```text
j = m, best = -1
for each row i:
    if j > 0 and g[i][j - 1] == 1:
        while j > 0 and g[i][j - 1] == 1:
            j = j - 1
        best = i + 1
return best
```

This walk has a name: the **staircase walk**. If you draw the path of the pointer, it goes down one row at a time and left in steps, like walking down a staircase from the top-right corner.

In Python:

```python
def row_with_most_ones(g):
    n = len(g)
    m = len(g[0])
    j = m
    best = -1
    for i in range(n):
        if j > 0 and g[i][j - 1] == 1:
            while j > 0 and g[i][j - 1] == 1:
                j -= 1
            best = i + 1
    return best
```

Let's run it by hand on the first example, starting from row 0. Here `m = 5`, so `j = 5`.

- `i = 0`, row `0 0 0 1 1`: `g[0][4] = 1`, so the row can win. Walk left: `g[0][4] = 1`, `j = 4`. `g[0][3] = 1`, `j = 3`. `g[0][2] = 0`, stop. `best = 1`. This row has `5 - 3 = 2` ones.
- `i = 1`, row `0 1 1 1 1`: `g[1][2] = 1`, so the row can win. Walk left: `j = 2`, then `g[1][1] = 1`, `j = 1`. `g[1][0] = 0`, stop. `best = 2`, with `5 - 1 = 4` ones.
- `i = 2`, row `0 0 1 1 1`: `g[2][0] = 0`. Skip after one look. This row has at most 4 ones.
- `i = 3`, row `0 1 1 1 1`: `g[3][0] = 0`. Skip. It has exactly 4 ones, a tie, and the tie keeps bench 2.

We return `2`. Correct, and we looked at only 8 cells in the search, not 20.

How many steps does the walk take? Every step of the inner `while` moves `j` left by one, and `j` starts at `m` and never goes below `0`. So over the **whole grid** the inner loop runs at most `m` times. The outer loop runs `n` times with one look each. Together: **at most `n + m` steps**, instead of `n · m`.

Now let's look at the wrong turns one at a time. Each of them passes the first sample, or nearly does, and fails somewhere else.

**Wrong turn 1: `>=` instead of `>`.** In the brute force, someone writes `if ones >= best_count` because "equal is also the most". On the first example, row 3 has `4` ones, `4 >= 4` is true, and `best` becomes `4`. We print `4` instead of `2`. **Lesson: when you walk in order and want the first winner, replace only on strictly bigger.**

**Wrong turn 2: `best` starts at `0`.** It feels natural to start a counter at 0. Then on an all-zero lab no row wins, `best` stays `0`, and we print `0`, a bench that does not exist. **Lesson: the start value is also the "nothing found" answer, so choose it to be exactly the value the statement asks for.**

**Wrong turn 3: returning `i` instead of `i + 1`.** Code counts rows from 0 and people count benches from 1. On the first example we would print `1` instead of `2`. **Lesson: convert to the statement's numbering at the moment you store the answer, in one place.**

**Wrong turn 4 (for the staircase): moving `j` back to `m` for every row.** If we restart `j` for each row, the walk is still correct, but it becomes the brute force again: each row can walk all `m` columns. The whole speed comes from **keeping** `j` from row to row.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `best` start at `-1`? Yes, so an all-zero lab returns `-1`.
- Does `j` start at `m`, past the last column? Yes, so the first row with a `1` can win.
- Before reading `g[i][j - 1]`, do we check `j > 0`? Yes, in both the `if` and the `while`. Without it, a full row would read column `-1`.
- Is `j` kept between rows, never reset? Yes.
- Do we store `i + 1`, the bench number? Yes.
- Does a tie leave `best` alone? Yes: a tied row has `g[i][j - 1] = 0`.
- Is the function called once per lab, with fresh `j` and `best`? Yes, they are local variables.

[[code-tabs]]

Notice how short this part is. The real work was in using the sorted rows.

## Testing / Reflection

Let's watch the staircase walk on the first sample, step by step: each time `j` moves left, and each time a bench becomes the best.

[[visual:most-ones-dry-run]]

### What is the time complexity?

Reading a lab costs `O(n · m)`, and the input is at most `3·10^5` cells, so reading is the biggest cost. After reading, the brute force needs `O(n · m)` more steps, and the staircase walk needs only `O(n + m)`. So the time complexity of the search is `O(n + m)` per lab, and the whole program is `O(sum of n · m)`, because of the reading.

Here both are fast enough. The staircase matters when the grid is already in memory and you are asked many questions about it, or in an interview, where the point is to use the sorted rows.

### What is the space complexity?

`O(1)` extra for the search: `j` and `best`. The grid itself takes `O(n · m)`.

### Interesting observations

- The sorted rows turned "count the `1`s" into "where does the block start". A property of the input changed the question we ask.
- A tie needs no special code in the staircase. A tied row simply has a `0` at `j - 1`.
- One start value, `best = -1`, handles "no `1`" and "no winner yet" at once, just like the "none" value in the second-highest problems.
- The pointer `j` only moves in one direction. That one fact is the whole proof that the walk is `O(n + m)`. You will meet this "the pointer never goes back" argument again in two pointers and sliding windows.
- Both solutions give the same answer on every input, and our tests run both. A simple, obviously correct version is the best tool to test a clever one.

### Common mistakes

- Using `>=` and getting the last tied bench.
- Starting `best` at `0` and printing `0` for an all-zero lab.
- Printing the index `i` instead of the bench number `i + 1`.
- Reading `g[i][j - 1]` without checking `j > 0` first, which reads outside the row when a row is full.
- Resetting `j` to `m` for every row, which throws away the speed of the staircase.
- Forgetting that each lab is separate: `best` and `j` must start fresh for every test case.

### Edge cases our tests check

A single socket that works and one that does not, a single bench, a single column, all-zero labs, all-one labs where every bench ties, a winner in the last row, ties at the end, many tiny labs (`10^4` of them), one large lab of about `3·10^5` cells, and labs where the last row is the only best one.

### Interview follow-ups

- "What if the rows were sorted the other way, `1`s first?" Walk from the top-left corner, and move the pointer right while the cell is `1`.
- "Can you find, for each row, where its first `1` is, faster than walking?" Yes: binary search on each row gives `O(n log m)`. Binary search comes later in this course.
- "What if the columns were also sorted?" Then the staircase walk also finds any value in the grid, starting from a corner. That is a classic search problem for a later chapter.
- "Return the count too." The best row has `m - j` ones at the end, so no extra work is needed.

**Reflection links a new idea to an old one: the brute force is the row sum and the running maximum from earlier problems, and the staircase walk is what happens when we let the sorted rows tell us which cells are worth looking at.**
