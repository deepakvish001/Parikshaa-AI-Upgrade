## Problem

**The rows of a sheet have different lengths. Turn the sheet so that column `j` becomes row `j`: new row `j` holds item `j` of every row that has one, from top to bottom.**

```
Input:
4
3 12 15 11
1 20
5 9 14 10 13 17
2 16 18

Output:
12 20 9 16
15 14 18
11 10
13
17
```

Every team has a runner 1, so the first line has all 4 times: 12, 20, 9 and 16. Team 2 has only 1 runner, so it drops out from line 2 on. Line 3 has the runner 3 of teams 1 and 3. Only team 3 has runners 4 and 5, so the last 2 lines have 1 time each. The longest row has 5 times, so there are 5 lines.

## Understand The Problem

Let's not jump to code. Turning a table on its side sounds like a 2-line loop. The catch is in the word "jagged": the rows are not all the same length.

Break the statement into parts:

- **The input is a list of rows.** Row `i` is team `i`. It has its own length `L`.
- **The output is a list of rows too.** New row `j` is "runner `j` of every team that has one".
- **The order inside a new row is the team order.** Team 1 first, then team 2, and so on. A team that is too short is skipped, not shown as a blank.
- **The number of new rows is the longest length.** It is not `r`, the number of teams. It is not the length of row 1 either.

A sheet whose rows have different lengths is called a **jagged** sheet (or jagged array). Turning a full rectangle on its side is called a **transpose**. Here we transpose a jagged sheet.

The shape of the solution, before we know it:

```
read the rows -> put item j of every row into new row j, in row order -> print the new rows
```

> **Note:** In an interview, ask about the shape first: "Are all rows the same length? Is the sheet square?" If you assume a rectangle or a square without asking, you have already written the bug.

### Questions about the input

- How many teams? **From 1 to 10^5.**
- How long is one row? **From 1 to 10^5.** No row is empty.
- How many times in all? **At most 10^5.** This is the important limit. A sheet can have 10^5 rows of length 1, or 1 row of length 10^5, or anything in between, but never more than 10^5 cells.
- How big is a time? **From 1 to 10^6.** It fits in an `int`, and we never add times up, so there is no overflow to fear.

### Questions about the output

- How many lines? **`c`, the largest `L`.** With 4 teams and a longest row of 5, there are 5 lines.
- Can a line be empty? **No.** Line `j` exists only because some row has an item `j`. Line 1 always holds all `r` teams.
- How much output? **Exactly as many numbers as the input has times.** Every cell appears once. We build the output in one string and print once.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's turn a few small sheets by hand.

**Example 1:** rows `12 15 11`, `20`, `9 14 10 13 17`, `16 18` → `12 20 9 16`, `15 14 18`, `11 10`, `13`, `17`.

**Why this example?** It has 4 teams but 5 output lines. The longest row is in the middle. A short row (team 2) drops out early, and the other rows keep going. Every jagged detail is here.

**Example 2:** rows `7 8 9`, `4`, `5 6` → `7 4 5`, `8 6`, `9`.

**Why this example?** Row 1 is the longest. A program that takes the number of lines from row 1 expects 3 lines here, which is right by luck. But for line 2 it asks team 2 for its runner 2, and team 2 has only 1 runner. That read goes past the end of the row.

**Example 3:** rows `1000000`, `1 2 3` → `1000000 1`, `2`, `3`.

**Why this example?** Row 1 is the shortest. Its length is 1, but the answer has 3 lines. There are 2 teams, so a program that thinks the sheet is square, 2 by 2, prints 2 lines and loses the time 3.

What did we do by hand each time? We took each time and asked 2 questions: **which new row does it go to, and where in that row?**

- The time at position `j` of any row goes to new row `j`. That part is easy.
- Inside new row `j`, the times are in team order. So a time from team 3 comes after the times from teams 1 and 2 that are also in new row `j`.

Observations:

- If we read the old rows **from top to bottom**, the times for new row `j` arrive in team order. So we never need to insert in the middle. We only ever **add at the end** of new row `j`.
- New row `j` is needed the first time any row has an item `j`. Since we see the items of a row in order `1, 2, 3, …`, new row `j` is created right after new row `j − 1`. The list of new rows only grows at its end too.
- Every cell is placed exactly once. So the real work is the number of cells, at most 10^5.

### Brute force

The plain way is to make the sheet a full rectangle first. Find the longest length `c`. Pad every row with blanks up to length `c`. Now column `j` is easy to read: go down the rows and skip the blanks.

```
c = the longest row length
pad every row with blanks up to length c
for j from 1 to c:
    for i from 1 to r:
        if row i has a real item at position j:
            print it
```

It is clearly correct. It reads the columns exactly the way the statement describes them.

But count the work. The loop runs `r · c` times, not "number of cells" times. If the sheet is close to a rectangle, these are almost the same. Now take a sheet with 50001 rows: all of them have length 1, except 1 row in the middle with length 49999. That is only 50000 + 49999 = 99999 cells. But `c = 49999`, so the loop runs 50001 · 49999, about 2.5 · 10^9 times. It also builds a padded rectangle of 2.5 · 10^9 slots, which is far too much memory. Most of those checks look at blanks.

> **Note:** When a problem limits the **total** size, like "the sum of all `L` is at most 10^5", count the work by that total. A loop over `rows × longest row` can be huge even when the total is small.

The brute force is still useful on small tests, where we can trust it to check the fast solution.

### Optimal

The observations already give the plan. Keep the new sheet as a list of rows, call it `cols`. Read the old rows from top to bottom. For item `j` of the current row:

1. If new row `j` does not exist yet (that is, `j` equals the number of new rows so far), add an empty new row at the end of `cols`.
2. Add the item to the end of new row `j`.

Then print `cols`, 1 new row per line.

Now the container. We need a list of lists where **each inner list has its own length**, and both the outer list and the inner lists **grow at the end**.

- **C++: `vector<vector<int>>`.** The outer `vector` holds 1 inner `vector<int>` per new row. Each inner vector is its own block of memory, so each can have a different size. `cols.emplace_back()` adds an empty new row. `cols[j].push_back(x)` adds `x` at the end of new row `j`. Both are amortised O(1).
- **Java: `ArrayList<ArrayList<Integer>>`.** The same idea. `cols.add(new ArrayList<>())` adds an empty new row, and `cols.get(j).add(x)` adds at the end, amortised O(1). The inner lists hold boxed `Integer` values, because Java collections cannot hold a plain `int`. For 10^5 cells that is fine.
- **A plain 2D array `int a[R][C]` in C++ is the wrong tool.** It reserves `R · C` slots, the same rectangle as the brute force. With 50001 rows and 49999 columns that is about 2.5 · 10^9 slots, which no memory limit allows.

Java has one more thing worth knowing. In Java, `int[][]` is already jagged: it is an array of references, and each reference points to its own `int[]` with its own length. `new int[r][]` makes the outer array, and `rows[i] = new int[length]` gives row `i` its own length. In C++ a built-in 2D array is always a rectangle; `vector<vector<int>>` is the C++ way to get a jagged one.

Let's run the plan on Example 1. The new rows grow like this:

- Row 1, `12 15 11`: new rows 1, 2 and 3 are created. They hold `12`, `15`, `11`.
- Row 2, `20`: new row 1 becomes `12 20`.
- Row 3, `9 14 10 13 17`: new row 1 becomes `12 20 9`, new row 2 becomes `15 14`, and new row 3 becomes `11 10`. New rows 4 and 5 do not exist yet, so they are created, and they hold `13` and `17`.
- Row 4, `16 18`: new row 1 is `12 20 9 16`, new row 2 is `15 14 18`.

That is exactly the expected output. Notice that row 3 reached new rows 4 and 5 for the first time, and they were made at that moment.

**Proof that the order is right.** Take any 2 times in new row `j`, from teams `a` and `b` with `a < b`. We read team `a`'s row before team `b`'s row. So the time from team `a` is added to new row `j` first, and since we only add at the end, it stays in front. So every new row is in team order. And every item `j` of every row is placed into new row `j` exactly once, so nothing is lost and nothing is repeated.

Now the tempting wrong turn. Many people write the turn like this, because it is how you transpose a rectangle:

```java
for (int j = 0; j < rows[0].length; j++) {   // "every row is as long as row 1"
    for (int i = 0; i < r; i++) {
        out.append(rows[i][j]).append(' ');
    }
    out.append('\n');
}
```

On a rectangle this is fine. **But this gives the wrong answer!** Look at Example 2. Row 1 has length 3, so the loop runs `j = 0, 1, 2`. For `j = 1` it reads `rows[1][1]`, but team 2's row has length 1. Java stops with `ArrayIndexOutOfBoundsException`, a runtime error. In Python, `row[j]` raises `IndexError`. In C++, `rows[i][j]` past the end of a `vector` is **undefined behaviour**: it may print a garbage number, or crash. And when row 1 is the shortest, as in Example 3, this loop prints too few lines and loses data without any error at all.

The second wrong turn is to think the sheet is square: print `r` lines, 1 per team, and check `j < length` for each row. Example 3 breaks it: 2 teams, but 3 lines are needed, so the time 3 is lost. And with 3 teams of 2 runners each, it prints an empty third line.

> **Note:** In C++, `v.at(j)` checks the index and throws `out_of_range` instead of reading garbage. It is a little slower than `v[j]`, but while you test, it turns a silent bug into a clear error.

**What about Python, JavaScript and C?** In Python, `cols` is a list of lists, and `append` is amortised O(1). JavaScript arrays grow with `push` in the same way. C has no growing vector, so the C reference makes 2 passes. The first pass counts how many items each new row gets. Then every new row gets its own slice of 1 flat array, and a second pass fills the slices in row order. This is what `vector<vector<int>>` does for us, by hand.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Is the number of output lines the **longest** row length, found while reading, not `r` and not the length of row 1?
- Is new row `j` created **when `j` equals the number of new rows**, and never read before it exists?
- Are the old rows read **top to bottom**, so every new row ends up in team order?
- Does each new row use **push_back / add at the end**, never insert at the front?
- Is the input read fast? There can be 10^5 rows. The C++ reference reads the whole input with 1 `fread`. The Java reference reads bytes with `DataInputStream` and avoids `Scanner`, which is slow.
- Is the output built in one string and printed once?

[[code-tabs]]

The C++ and Java code match line by line. `cols.emplace_back()` in C++ and `cols.add(new ArrayList<>())` in Java both add an empty new row. Then `cols[j].push_back(x)` and `cols.get(j).add(x)` add the time. The outer loop reads the rows in order, so nothing else is needed to keep team order.

> **Note:** In C++ the loop `for (const vector<int>& col : cols)` takes each new row **by reference**. Without the `&`, every pass of the loop would copy a whole new row first. In Java, `for (ArrayList<Integer> col : cols)` is always a reference, because Java variables of object type are references.

## Testing / Reflection

Let's run the code on a small sheet: rows `5 8 2`, `9` and `4 6`. We watch the new rows grow and then print.

[[visual:turn-dry-run]]

Row 1 creates 3 new rows, holding 5, 8 and 2. Row 2 only adds 9 to new row 1. Row 3 adds 4 to new row 1 and 6 to new row 2. The output is `5 9 4`, then `8 6`, then `2`.

**Time complexity:** O(r + cells). Every cell is read once and pushed once, and each push is amortised O(1). Creating a new row is O(1) and happens at most `c` times. Printing writes each cell once. Compare the brute force: O(r · c), about 2.5 · 10^9 for a sheet with 1 long row and 50000 short ones.

**Space complexity:** O(cells) for the new rows and the output.

Interesting observations:

- **The input order does the sorting for us.** Reading rows top to bottom and only adding at the end keeps every new row in team order.
- **The container matches the shape.** A jagged sheet needs a list of lists, where each inner list has its own length. A fixed `R × C` array forces a rectangle.
- **The limit on total cells is the real size of the problem.** Count work by cells, not by rows times columns.

How we tested it:

- The brute force, which pads to a rectangle, checked every small test.
- Tests where row 1 is the longest, the shortest, or the same as the others catch the "length of row 1" mistake.
- Tests with more rows than columns, and more columns than rows, catch the "square" mistake.
- A sheet with 50001 rows of length 1 and 1 row of length 49999 makes any `rows × columns` loop about 2.5 · 10^9 steps.
- The largest cases: 10^5 rows of length 1 (1 output line), and 1 row of length 10^5 (10^5 output lines).

Common mistakes:

- Taking the number of columns from row 1.
- Printing `r` lines, as if the sheet were square.
- Reading `rows[i][j]` without checking that row `i` is long enough.
- Making a fixed `R × C` array, which does not fit in memory for a long, thin sheet.
- Printing a blank or a 0 for a team that has no runner `j`.

Related problems in this chapter: `row-and-column-sums` (a full grid read by rows and by columns) and `insert-at-positions` (where adding in the middle of a vector costs O(n), the thing we avoided here).

Interview follow-ups:

- **What if you turn the new sheet once more?** You get the old sheet back only if the old rows were sorted from longest to shortest. Otherwise a short row in the middle "moves down". Try Example 1: turning the output again gives rows of lengths 5, 3, 2, 1, not 3, 1, 5, 2.
- **What if the sheet is a full `n × n` square and memory is tight?** Turn it in place: for every pair `i < j`, swap `a[i][j]` with `a[j][i]`. That is n · (n − 1) / 2 swaps and no extra sheet.
- **What if the judges want blanks kept, so every line has `r` places?** Then the answer really is a rectangle of `r · c` places, and the output size itself is `r · c`. Print a `-` for a missing runner.
- **What if the rows arrive one by one and you must print new row 1 as soon as possible?** You cannot: the last team still adds to new row 1. Every new row is final only after the last row is read.

**Revision card:** `vector<vector<int>>` / `ArrayList<ArrayList<Integer>>`, read rows top to bottom, create new row `j` when it is first needed, push each item to the end of new row `j`, O(r + cells).

**A jagged sheet needs a container with jagged rows. Let each new row grow at its end, count the work by cells, and never assume the rows share one length.**
