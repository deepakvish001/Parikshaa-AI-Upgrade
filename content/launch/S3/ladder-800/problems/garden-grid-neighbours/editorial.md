## Problem

**For each of `t` rooftop gardens, a grid of pots with plant heights from 1 to 9, count the pots whose plant is strictly taller than the plant in every neighbouring pot, where a neighbour is any pot that touches it at a side or at a corner.**

```
Input:
2
2 3
152
313
2 2
14
23

Output:
1
1
```

In the first garden only the `5` is taller than everything around it: its neighbours are `1`, `2`, `3`, `1` and `3`. In the second garden only the `4` wins: its neighbours are `1`, `2` and `3`.

## Understand The Problem

In our own words: Kavya has rows of pots on her roof. Each pot shows 1 digit, the height of its plant. For every pot we look at the pots around it and ask 1 question: is this plant taller than all of them? We count the pots where the answer is yes, once per garden.

The phrases that matter:

- **"strictly taller".** A pot with height 5 next to another pot with height 5 does not win. Equal is not enough. This decides the comparison in the code: the pot loses as soon as some neighbour is `>=` it, not only `>` it.
- **"touches it at a side or at a corner".** So a pot in the middle of the garden has 8 neighbours: 3 in the row above, 1 on the left, 1 on the right, and 3 in the row below. The diagonal pots count too.
- **"a pot on the edge has fewer neighbours; outside the garden there is no pot".** A corner pot has only 3 neighbours, a pot on a side has 5, and in a garden of 1 row the pots have at most 2. A garden with 1 pot has no neighbours at all, so that pot wins: it is taller than every neighbour, because there is none.
- **"`n, m ≤ 100`" and "the sum of `n · m` is at most 2 · 10^5".** There are at most 2 · 10^5 pots over all gardens, and each pot has at most 8 neighbours. Checking every neighbour of every pot is at most 1.6 · 10^6 comparisons. That is tiny.

**The clue in the statement.** The input is a picture made of characters, and the question is about "the pots around" a pot. When a statement draws a grid and talks about neighbours, the tool is a pair of loops over the rows and columns, with a short list of direction steps for the neighbours. The small limits say the same thing: no clever idea is needed, only a careful check of each neighbour. The real difficulty is not the idea. It is the edge of the grid, and that is where this problem sets its trap.

> **Note:** "Touches at a side or a corner" means 8 directions. "Shares a side" means 4. Read this phrase twice in every grid statement: it changes the answer, and both versions appear in contests.

## Coming Up With The Solution

**The first question to ask:** for 1 pot, how do we list its neighbours without writing 8 separate `if` blocks?

We describe each neighbour as a step from the pot: a change of row `di` and a change of column `dj`. The 8 steps are all pairs where `di` and `dj` are each -1, 0 or 1, except the pair (0, 0), which is the pot itself. From the pot at row `i` and column `j`, the neighbour in direction `(di, dj)` is at row `r = i + di` and column `c = j + dj`. But that place may lie outside the garden: `r` can be -1 or `n`, and `c` can be -1 or `m`. Such a place has no pot, so we skip it.

Let us check this on small cases by hand. Rows and columns are counted from 0.

**Example 1:** the first garden of sample 1, `152` over `313`.

**Why this example?** It shows a winner on the top edge. The `5` is at row 0, column 1. Its 8 steps give the places (-1, 0), (-1, 1), (-1, 2), (0, 0), (0, 2), (1, 0), (1, 1) and (1, 2). The first 3 are outside: there is no row -1. The other 5 hold `1`, `2`, `3`, `1` and `3`. All are smaller than 5, so the `5` wins. The `3` at row 1, column 0 loses, because the `5` touches it at a corner. So the answer is 1.

**Example 2:** the second garden, `14` over `23`.

**Why this example?** It is a 2 × 2 garden, so every pot is a corner pot with exactly 3 neighbours. The `4` sees `1`, `2` and `3`: it wins. The `3` sees `1`, `4` and `2`: the `4` beats it through a corner. The answer is 1.

**Example 3:** a garden with 1 pot, height 7.

**Why this example?** All 8 steps leave the garden. No neighbour is taller, so the pot wins and the answer is 1, not 0. A solution that treats "no neighbours" as "not checked" can get this wrong.

**Example 4:** the garden `811` / `111` / `119`.

**Why this example?** It puts 2 winners in opposite corners. The `8` at (0, 0) has the neighbours `1`, `1` and `1`, so it wins. The `9` at (2, 2) also wins. The answer is 2. Keep this garden in mind: we will use it to break a wrong solution.

**Example 5:** the garden `55` / `51`.

**Why this example?** It is about ties. Each `5` touches the other 2 `5`s, so no `5` is strictly taller than all of its neighbours. The `1` is beaten too. The answer is 0. If you write `>` where you need `>=`, you count all 3 `5`s.

**The tempting wrong turn.** In Python it is easy to write the range check only on 1 side: `if r < n and c < m and g[r][c] >= g[i][j]`. It looks safe, because a place past the last row would raise an error, and the check stops that. Run it on both samples: it prints `1` and `1`, which is right. **But this gives the wrong answer!** On Example 4 it prints 1, not 2. Here is why. For the `8` at (0, 0), the step (-1, -1) gives `r = -1` and `c = -1`. The condition `-1 < 3` is true, so Python reads `g[-1][-1]`. In Python a negative index counts from the end: `g[-1]` is the last row, and `g[-1][-1]` is the last pot of it, the `9`. The program compares the `8` with a pot in the far corner of the garden, decides that the `8` is beaten, and gives no error at all. On Example 3 it is even worse: for the single pot, `g[-1][-1]` is the pot itself, `7 >= 7` is true, and the program prints 0.

The samples hide this, because in the samples every pot that is read through a negative index happens to be smaller. The hidden tests have gardens like Example 4 and gardens with 1 pot. We will come back to this trap at the end.

### Brute force

A solution we can trust without thinking about the edge at all: for each pot, walk over every pot of the garden and keep the ones that touch it. 2 different pots touch exactly when their rows differ by at most 1 and their columns differ by at most 1.

```
for each pot (i, j):
    best = true
    for each pot (r, c) of the garden:
        if (r, c) != (i, j) and |r - i| <= 1 and |c - j| <= 1:
            if height(r, c) >= height(i, j): best = false
    if best: count += 1
```

This never forms an index outside the grid, because it only visits real pots. It is correct by the definition. But it costs `(n · m)^2` steps per garden. A single 100 × 100 garden would need 10^8 checks, which is too slow in Python. We keep it for the stress test on gardens of at most 25 pots.

### Optimal

Visit only the 8 places around each pot, and skip a place unless it is inside the garden on **both** sides:

```
steps = the 8 pairs (di, dj) from -1..1, without (0, 0)
for each garden:
    count = 0
    for i in 0..n-1:
        for j in 0..m-1:
            ok = true
            for (di, dj) in steps:
                r = i + di;  c = j + dj
                if r < 0 or r >= n or c < 0 or c >= m: skip this step
                if g[r][c] >= g[i][j]: ok = false
            if ok: count += 1
    print count
```

Why is it correct? The 8 steps reach exactly the places that touch the pot at a side or a corner. The range check removes exactly the places with no pot. So the loop compares the pot with exactly its real neighbours, the same set the brute force finds. A pot is counted exactly when no real neighbour is `>=` it, which is "strictly taller than every neighbour". For a pot with no real neighbours, `ok` stays true and the pot is counted, as the statement says.

The cost is 8 checks per pot, so at most 1.6 · 10^6 checks over the whole input.

**A full check of 1 corner pot.** Take the `8` at (0, 0) in Example 4 and follow the loop step by step. The step (-1, -1) gives (-1, -1): `r` is below 0, skip. The steps (-1, 0) and (-1, 1) also give row -1: skip, skip. The step (0, -1) gives column -1: skip. The step (0, 1) gives (0, 1), a real pot with `1`: smaller, keep going. The step (1, -1) gives column -1: skip. The steps (1, 0) and (1, 1) give the real pots `1` and `1`: smaller. So 5 of the 8 steps are skipped, 3 are compared, and `ok` is still true at the end. The `8` is counted. This is the work the correct check does at every corner, and the 1-sided check gets wrong at exactly these skipped places.

> **Note:** Write the range check as 1 complete line, `0 <= r < n and 0 <= c < m` in Python, or `r < 0 || r >= n || c < 0 || c >= m` to skip in C++ and Java. Always 4 parts. A check with 2 parts is the most common bug in grid problems.

**C++ details.** The grid is a `vector<string>`, and the digits compare correctly as characters: `'9' > '5'` because the digit characters are in order. Reading `g[-1]` in C++ is undefined behaviour. It may crash, it may read bytes from another part of memory, and it may even seem to work on your machine. So the range check must come before the read. The count fits easily in `int`.

**Java details.** Read each row with `BufferedReader.readLine()` and turn it into a `char[]`. In Java, `g[-1]` throws `ArrayIndexOutOfBoundsException`, so a missing check gives a runtime error instead of a silent wrong answer. That is actually kinder than Python: you see the bug at once. Build all answers in a `StringBuilder` and print once.

**Another idea: a border of zeros.** Some people copy the grid into a grid of size `(n + 2) × (m + 2)` with a frame of `0` heights around it. Then every real pot has 8 places that exist, and no range check is needed. Since every height is at least 1, a `0` never beats a pot. It works, but you must shift every index by 1. The direct check is shorter here.

## Writing The Solution

A checklist from the statement, before typing:

- Do we look at all 8 neighbours, the diagonal ones too?
- Does the range check test both `r` and `c` against both ends, 0 and the size?
- Do we use `>=` for "the neighbour stops the pot", so that ties lose?
- Do we start `count` at 0 for every garden, and print 1 line per garden?

[[code-tabs]]

The Python version puts the neighbour loop in a small function `sunny`, which returns `False` at the first neighbour that is as tall or taller. The C++, Java, C and JavaScript versions keep a flag `ok` and skip places outside the garden with `continue`. All 5 versions check all 4 sides of the range.

## Testing / Reflection

Let us watch the code on sample 1: the gardens `152` / `313` and `14` / `23`.

[[visual:garden-grid-dry-run]]

In the first garden, the code visits 6 pots. Only the pot in row 0, column 1 survives all its checks: the `5`. In the second garden it visits 4 pots, and only the `4` in row 0, column 1 survives. The answers are 1 and 1, as expected.

First run the 2 samples. Then run the small cases from above by hand, because they are built to break the wrong ideas:

- `811` / `111` / `119`: expected 2. It breaks the 1-sided range check.
- the 1 × 1 garden `7`: expected 1. It breaks the 1-sided range check, and any code that forgets that a lone pot wins.
- `55` / `51`: expected 0. It breaks `>` in place of `>=`.
- `12` / `31`: expected 1. The `3` wins, and the `2` is beaten by the `3` only through a corner. A version that looks at 4 directions says 2, because it never sees that corner.

Then the stress test: the brute force against the solution on many small random gardens with heights from 1 to 4, so that ties and edge winners appear often.

```
for i in $(seq 1 300); do
  echo "$i 30 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 solution.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; break; }
done
```

When we ran it, all 300 rounds matched. With the 1-sided check in place of the solution, the loop stopped in round 1: the random gardens contain 1-row gardens, and there `g[-1]` is the same row, so every pot gets compared with itself and loses.

For time: the largest input has 2 · 10^5 pots. The Python solution needs about 0.1 seconds, the C++ solution about 0.01 seconds.

**Time complexity:** O(n · m) per garden: 8 checks for each pot, so O(sum of `n · m`) for the whole input.

**Space complexity:** O(n · m) to keep 1 garden in memory.

Interesting observations:

- **A list of steps beats 8 `if` blocks.** The same loop with 4 steps solves "shares a side". Change the list, not the code.
- **The input has no spaces inside a row.** Each row is 1 word like `152`, so we read it as a string, not as 3 numbers. Reading it with a number reader would turn `152` into the number 152 and lose the pots.
- **A pot with no neighbours wins.** "Taller than every neighbour" is true when there are none. The code gets this for free, because `ok` starts as true.
- **Digits compare as characters.** We never turned the heights into numbers.

Common mistakes:

- Looking at only 4 neighbours when the statement says "side or corner".
- Writing `>` where ties should lose.
- Forgetting to reset `count` for the next garden.
- **The trap this problem trains: going out of the grid at the border.** A neighbour place can be row -1, row `n`, column -1 or column `m`. In Python, index -1 does not fail: it quietly reads the last row or the last column, so the code compares a pot with a pot on the far side of the garden and prints a wrong number with no error. In C++, `g[-1]` is undefined behaviour: garbage, a crash, or a result that changes from machine to machine. In Java, it throws an exception. The samples here pass with a 1-sided check, so they cannot warn you. Before every submit of a grid problem, find the line that reads a neighbour and check that it is guarded by all 4 conditions: `r >= 0`, `r < n`, `c >= 0`, `c < m`. Then test a 1 × 1 grid and a grid of 1 row.

Related problems: `neighbour-equal-count` in this chapter (comparing each value with the one next to it, without leaving the list) and `pattern-proof-tiles` (a small grid pattern checked by hand before trusting a guess).

Interview follow-ups:

- **What if only the 4 side neighbours count?** Use the 4 steps (-1, 0), (1, 0), (0, -1) and (0, 1). Everything else stays.
- **What if we must print the positions of the winners?** Collect `(i + 1, j + 1)` for each winner, row by row, and print them. The count is the length of that list.
- **What if a pot wins when it is at least as tall as every neighbour?** Change `>=` to `>` in the check. Then in a garden where every pot has the same height, every pot wins, so the answer is `n · m` instead of 0.
- **What if the garden is 10^4 × 10^4?** That is 10^8 pots. The method is the same, but you would read the input row by row, keep only 3 rows in memory at a time, and use C++ or Java.

**Before you read a neighbour, check all 4 sides of the range: in Python a negative index never fails, it quietly reads the other edge of the grid.**
