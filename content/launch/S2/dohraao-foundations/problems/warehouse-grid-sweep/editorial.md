## Problem

**We get an `n × m` grid of stock counts and `q` questions. `R i` asks for the total of row `i`, and `C j` asks for the total of column `j`. Print the answer to every question.**

```text
Input              Output
2 3                12
5 0 7              1000000005
1000000000 2 3     1000000005
4                  10
R 1
C 1
R 2
C 3
```

Row 1 is `5 + 0 + 7 = 12`. Column 1 is `5 + 1000000000 = 1000000005`. Row 2 is `1000000000 + 2 + 3 = 1000000005`. Column 3 is `7 + 3 = 10`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later. This chapter asks for Polya's four steps on every problem: understand, plan, code, check. We start with step one.

> **Note:** This is a revision problem, so the statement does not name the tool. The clue is in two words: "all day long". The same fixed grid gets many questions. Whenever data stays fixed and questions keep coming, ask what work can be done **once** before the first question.

Let's break the statement into its **key parts**:

- The grid has `n` **rows** and `m` **columns**. It does **not** have to be square.
- A **row** has `m` places. A **column** has `n` places. Mixing these two up is the most common bug here.
- Rows and columns are numbered **from 1**, not from 0.
- There are `q` questions. Each one is either `R i` or `C j`, and each gets **one line** of output.
- The grid **never changes** while the questions come in.
- A total can be **far bigger** than one stack.

We write the whole program ourselves, so let's write its shape first:

```cpp
int main() {
    // read n and m
    // read the grid, n lines of m numbers
    // read q
    // for each question:
    //     R i : print the total of row i
    //     C j : print the total of column j
    return 0;
}
```

We do not know yet where the totals come from. Let's ask questions about the input until the plan is clear.

### Questions about the grid

- How big can it be? **`n · m ≤ 2·10^5`.** So the grid can be `1 × 200000`, `200000 × 1`, `447 × 447`, or anything in between.
- Can `n` or `m` be 1? **Yes.** A single row or a single column is allowed, and our tests use both.
- Is it square? **Not always.** Only `n · m` is limited.

### Questions about the stock

- Can a stock be 0? **Yes**, an empty place is normal.
- Can it be negative? **No**.
- How big? **Up to `10^9`.** One stock fits in an `int` (its limit is about `2.1·10^9`).
- How big can a total be? A row has up to `2·10^5` places, so a total can reach `2·10^5 · 10^9 = 2·10^14`. **That does not fit in an `int`.** We need `long long` in C++ and `long` in Java.

> **Note:** "One value fits, so the sum fits" is a trap we met in S1. Two values of `10^9` already pass `2^31 - 1 = 2147483647`, and the second sample has a column of three of them.

### Questions about the queries

- How many? **Up to `10^5`.**
- Is the index always valid? **Yes**: `1 ≤ i ≤ n` for `R`, and `1 ≤ j ≤ m` for `C`.
- Can the same row be asked many times? **Yes**, nothing stops it.

### Questions about the output

- One number per question, in the order of the questions.
- There is always at least one question, so the output is never empty.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

This is step two of Polya: the plan. Let's look at a few examples first.

```text
grid 2 x 3:   5 0 7 / 1000000000 2 3
R 1, C 1, R 2, C 3   ->  12, 1000000005, 1000000005, 10
```

**Why this example?** The grid is not square, so a row (3 places) and a column (2 places) have different lengths. It has a 0, and a big value that makes one row and one column large.

```text
grid 3 x 2:   1000000000 4 / 1000000000 0 / 1000000000 9
C 1, C 2, R 2, R 3   ->  3000000000, 13, 1000000000, 1000000009
```

**Why this example?** Column 1 adds up to `3·10^9`, more than an `int` can hold. It also has more rows than columns, the other non-square shape.

```text
grid 1 x 4:   6 6 6 6
R 1, C 4, R 1, C 1   ->  24, 6, 24, 6
```

**Why this example?** A single row. Every column has just one place, and the same question comes twice. It shows that the grid can be thin, and that a question can repeat.

We will use the first example for our hand run. It is small enough to hold in our head, and it has both kinds of questions.

Some observations:

- A row total needs **every** place in that row, and a column total needs every place in that column. There is no shortcut for one question.
- But the grid is **fixed**. The total of row 1 is the same for the first question and for the hundredth.
- Every place belongs to **exactly one row and one column**. So one walk over the grid touches every place once, and at that moment we know both its row and its column.
- The answer for a question depends only on the index, so there are at most `n` different row answers and `m` different column answers.

### Brute force

The first idea that fits in our head: keep the whole grid, and for every question walk the asked row or column and add it up.

```python
for _ in range(q):
    # read kind and idx
    total = 0
    if kind == "R":
        for j in range(m):
            total += grid[idx - 1][j]
    else:
        for i in range(n):
            total += grid[i][idx - 1]
    out.append(str(total))
```

This is correct, and on small grids it is a good way to check a faster answer. But how much work is it? A row question costs `m` steps and a column question costs `n` steps. The worst grid is `1 × 200000` with `10^5` questions `R 1`: that is `10^5 · 2·10^5 = 2·10^10` additions. Even C++ cannot do that in one second, and Python would need hours.

The waste is easy to see: the hundredth `R 1` adds up exactly the same numbers as the first one.

### Optimal

So let's do the adding **once**, before the first question. Make two arrays:

- `rowTotal[i]` for `i = 1..n`: the total of row `i`;
- `colTotal[j]` for `j = 1..m`: the total of column `j`.

Then walk the grid once. When we read the place in row `i` and column `j` with stock `x`, it adds to its row **and** to its column:

```python
row_total = [0] * (n + 1)
col_total = [0] * (m + 1)
for i in range(1, n + 1):
    for j in range(1, m + 1):
        x = next_number()
        row_total[i] += x
        col_total[j] += x
```

We give each array one extra box so that the index in the question is the index in the array: box 0 is never used. After the sweep, each question is a single lookup:

```python
if kind == "R":
    answer = row_total[idx]
else:
    answer = col_total[idx]
```

We do not even have to keep the grid. We need each stock only once, at the moment we read it.

Let's run it by hand on the first example, starting from the first place. At the start `rowTotal = [_, 0, 0]` and `colTotal = [_, 0, 0, 0]`.

- Place (1, 1), stock 5: `rowTotal[1] = 5`, `colTotal[1] = 5`.
- Place (1, 2), stock 0: `rowTotal[1] = 5`, `colTotal[2] = 0`.
- Place (1, 3), stock 7: `rowTotal[1] = 12`, `colTotal[3] = 7`.
- Place (2, 1), stock 1000000000: `rowTotal[2] = 1000000000`, `colTotal[1] = 1000000005`.
- Place (2, 2), stock 2: `rowTotal[2] = 1000000002`, `colTotal[2] = 2`.
- Place (2, 3), stock 3: `rowTotal[2] = 1000000005`, `colTotal[3] = 10`.

Now the questions:

- `R 1`: `rowTotal[1] = 12`.
- `C 1`: `colTotal[1] = 1000000005`.
- `R 2`: `rowTotal[2] = 1000000005`.
- `C 3`: `colTotal[3] = 10`.

The output is `12, 1000000005, 1000000005, 10`, the expected output. A quick sanity check: the row totals add up to `12 + 1000000005 = 1000000017`, and the column totals add up to `1000000005 + 2 + 10 = 1000000017`. Both are the total of the whole grid, as they must be.

> **Note:** "The row totals and the column totals must have the same sum" is a free test you can put in your own code while debugging. Checks like this, which compare two ways of counting the same thing, catch many bugs before the judge does.

Let's recap what we found:

1. The grid is fixed, so the totals can be computed before the questions.
2. One sweep fills both arrays, because every place has one row and one column.
3. Each question is then `O(1)`.
4. The totals need 64-bit numbers.

Now the wrong turns, because each one is a real mistake.

**Wrong turn 1: totals in `int`.** The sweep is right, but `int rowTotal[...]` wraps around after `2147483647`. On the second example column 1 should be `3000000000`, and an `int` gives `-1294967296` in Java (and undefined behaviour in C++). **Lesson: decide the type of a sum from the biggest possible sum, not from one value.**

**Wrong turn 2: rows and columns swapped.** It is easy to read the first line as "columns rows", or to make `rowTotal` with `m` boxes. On a square grid every test still passes, which is why this bug survives so long. On the first example, reading `n = 3, m = 2` cuts the numbers `5 0 7 1000000000 2 3` into rows `5 0 / 7 1000000000 / 2 3`, and every total is wrong. **Lesson: test on a grid that is not square. A square grid hides any mix-up of `n` and `m`.**

**Wrong turn 3: forgetting that the index starts at 1.** If the arrays have exactly `n` and `m` boxes and the code uses `rowTotal[i]` for the question `R n`, it reads one box past the end. Either give each array one extra box, as we do, or subtract 1 from every index in the questions. Our tests ask for the last row and the last column on purpose.

**Wrong turn 4: keeping the brute force "because it is simple".** It passes every small test and then fails on time. Here the slow version is easy to spot from the constraints: `q · max(n, m)` can be `2·10^10`.

## Writing The Solution

This is step three: code. If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are `rowTotal` and `colTotal` 64-bit? Yes: `long long` in C++, `long` in Java. Python integers never overflow, and a JavaScript number holds integers exactly up to about `9·10^15`, which is more than `2·10^14`.
- Does `rowTotal` have `n + 1` boxes and `colTotal` `m + 1` boxes? Yes, in that order.
- Is the inner loop over `j` up to `m`, and the outer loop over `i` up to `n`? Yes.
- Is every place added to **both** totals? Yes, two lines in the inner loop.
- Is the output built in one string and printed once? Yes, so `10^5` lines are fast.

One more detail is reading the questions. The first part of a question is a letter, so we read it as a **word**: `cin >> kind` with a `string` in C++, `in.next()` in Java, and in Python the bytes from `sys.stdin.buffer` turned into text with `decode()`. In Java we compare it with `kind.equals("R")`, never with `==`, which compares references, not text.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

This is step four: check. Let's watch the code on the first sample: the sweep fills both totals, and then each question is one lookup.

[[visual:warehouse-grid-sweep-dry-run]]

### What is the time complexity?

The sweep touches each place once, `O(n · m)`. Each question is one lookup, `O(1)`. So the time complexity is `O(n · m + q)`, about `3·10^5` steps in the worst case, compared with `2·10^10` for the brute force.

### What is the space complexity?

`O(n + m)` for the two arrays of totals. We never store the grid itself.

### Interesting observations

- This is the **precompute, then answer** pattern: when the data is fixed and the questions are many, spend one pass to build answers, and make each question cheap. We will meet it again as prefix sums, where the saved values are running totals.
- One sweep can fill **several** summaries at once. Here it fills two; it could also find the biggest stack of each row in the same loop.
- The two arrays have **different sizes**, `n + 1` and `m + 1`. Their sizes say which one belongs to rows and which to columns, so naming them `rowTotal` and `colTotal` is part of avoiding wrong turn 2.
- The row totals and the column totals always have the same sum: the whole grid.

> **Note:** Spaced revision works better than one long session. This problem uses three tools from earlier chapters: the 2D grid walk, a sum in 64-bit, and an array indexed by a number from the input. If one of them felt shaky, go back to that chapter's lesson for ten minutes today and again in a few days.

### Common mistakes

- `int` totals, which wrap around past `2^31 - 1`.
- Swapping `n` and `m`, which only shows on a non-square grid.
- Arrays of exactly `n` and `m` boxes used with 1-based indexes.
- Walking the row or column again for every question.
- Comparing the letter with `==` in Java.
- In C++, reading with slow input and no `ios::sync_with_stdio(false)`; `2·10^5` numbers then take much longer than they should.

### How can we test it ourselves?

Make small random grids with `n` and `m` between 1 and 4, and a few questions each. Run the brute force and the fast version on the same input and compare the outputs line by line. Use **non-square** grids most of the time, and put a few values of `10^9` in some tests so that the 64-bit totals are checked too. Then try one long thin grid, `1 × 200000`, to see the brute force slow down while the fast version stays instant.

### Edge cases our tests check

A `1 × 1` grid, a single row, a single column, `1 × 200000` and `200000 × 1` grids, square and non-square grids, rows of zeros, every place at `10^9` so that totals reach `2·10^14`, questions on the first and the last row and column, the same question asked many times, and `10^5` questions at once.

### Interview follow-ups

- "A question may also change one place: `S i j x` sets its stock to `x`." Subtract the old value from `rowTotal[i]` and `colTotal[j]`, add the new one, and keep the grid this time. Still `O(1)` per question.
- "Which row has the biggest total?" One walk over `rowTotal`, keeping the first row on a tie.
- "Answer the total of a rectangle of rows `r1..r2` and columns `c1..c2`." Row totals are not enough. This needs 2D prefix sums, which come in a later stage.
- "The grid is too big to fit in memory." We never stored it, so this solution already works: it reads each stock once and forgets it.

**Reflection links a new idea to an old one: the 2D grid chapter taught us to walk rows and columns, and the S1 overflow rule chose `long long`; doing that walk once, before the questions, is what turns `2·10^10` steps into `3·10^5`.**
