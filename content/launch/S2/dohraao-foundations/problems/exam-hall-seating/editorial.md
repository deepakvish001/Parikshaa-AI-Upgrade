## Problem

**An exam hall is an `r × c` grid of `S` (student) and `.` (empty). A risky pair is two students side by side in the same row. We must print the number of risky pairs and the 1-based row with the most pairs, the first on a tie.**

```text
Input        Output
4 6          5 2
S.SS.S
SSS...
......
.SS.SS
```

Row 1 has one pair (seats 3 and 4). Row 2 has `SSS`, which is two pairs. Row 3 has none. Row 4 has two. The total is 5, and rows 2 and 4 tie with 2 pairs, so row 2 is printed.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later. Polya asks us to draw a figure; here the input already is one, so let's read it slowly.

> **Note:** This is a revision problem, so the statement does not name the tool. Picking the tool is part of the work. Read the words slowly and ask which pattern they point to.

Let's break the statement into its **key parts**:

- The input is a **grid**: `r` rows, each a string of `c` characters.
- A pair means **left and right neighbours in one row**. Students one behind the other do **not** count.
- `SSS` is **two** pairs. Pairs can share a student.
- We print **two numbers**: the total over the hall, and the **row with the most pairs**, the **first** one on a tie.

We write the whole program ourselves, so let's write its shape first:

```cpp
int rowPairs(const string& row) {
    // count j where row[j] and row[j + 1] are both 'S'
}

int main() {
    // read r, c and the r rows
    // for each row: p = rowPairs(row); add p to total; keep the first row with the biggest p
    // print total and that row
    return 0;
}
```

### Questions about the input

- Can `c` be 1? **Yes**. Then no row has a pair.
- Can the hall be empty? **Yes**, all dots. The answer is `0 1`.
- Can every seat be taken? **Yes**. Then each row has `c - 1` pairs.
- How big? **Up to 500 × 500**, so the total is at most `500 · 499`, which fits in an `int`.

### Questions about the output

- Rows are **1-based**, from the top.
- If every row has 0 pairs, the first row, row 1, is the answer.

## Coming Up With The Solution

Let's look at a few examples first.

```text
SSS...   ->  2 pairs
```

**Why this example?** Three in a row. It checks that pairs overlap, and that each pair is counted once.

```text
S.
S.       ->  0 pairs
```

**Why this example?** The two students sit one behind the other. That is not a risk, so a check on the row below would be wrong here.

```text
...
S.S
.S.      ->  0 1
```

**Why this example?** No pairs at all, and the students are close but never side by side. Every row ties with 0, and the first row must be printed.

Some observations:

- A pair is fully described by its **left seat** `j`: seat `j` and seat `j + 1`. If we count each pair at its left seat only, we never count it twice.
- So `j` runs from 0 to `c - 2`. The last seat has no right neighbour.
- The rows are independent. Counting a row is a small function, and the main loop is the **"max with index"** pattern from the arrays chapter, like "the best row" in this chapter's lesson, but with pairs instead of sums.

### Brute force

For each row, try every pair of seats `(a, b)` with `a < b`, and count those that are next to each other and both taken:

```python
for a in range(c):
    for b in range(a + 1, c):
        if b - a == 1 and hall[i][a] == "S" and hall[i][b] == "S":
            p += 1
```

This is correct, but most of these pairs are far apart and can never count. It costs `c^2 / 2` per row: about `500 · 125000 = 6·10^7` steps for the full hall.

### Optimal

For each row, one walk: `for j in 0 .. c - 2`, if `row[j] == 'S'` and `row[j + 1] == 'S'`, add 1. Then `total += p`, and if `p > best_pairs`, set `best_pairs = p` and `best_row = i + 1`. We start with `best_pairs = -1`, so even a row with 0 pairs beats it, and row 1 is chosen when nothing better comes.

Let's run it by hand on the sample, starting from row index 0:

- Row 0, `S.SS.S`: only indices 2 and 3 form a pair, `p = 1`. Total 1. `1 > -1`, best is row 1.
- Row 1, `SSS...`: pairs start at indices 0 and 1, `p = 2`. Total 3. `2 > 1`, best is row 2.
- Row 2, `......`: `p = 0`. Total 3.
- Row 3, `.SS.SS`: pairs start at indices 1 and 4, `p = 2`. Total 5. `2 > 2` is false, so row 2 stays.
- Print `5 2`.

A wrong turn worth seeing: for each student we check the seat on the left **and** the seat on the right. Every pair is then found from both of its ends, and the total doubles to 10. **Lesson: give every pair one owner, such as its left seat, and count it only there.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the inner loop stop at `c - 2`, so `row[j + 1]` stays inside the row? Yes.
- Do we look only inside the row, never at the row below? Yes.
- Is the comparison strict `>`, so the first best row wins? Yes.
- Does `best_pairs` start at `-1`, so an all-empty hall prints row 1? Yes.
- Is the row number `i + 1`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each row's pairs going into the total, and each time the best row changes.

[[visual:exam-hall-seating-dry-run]]

### What is the time complexity?

Each seat is looked at once or twice, so the time complexity is `O(r · c)`, at most `2.5·10^5` steps.

### What is the space complexity?

`O(r · c)` for the map, or `O(c)` if we count each row as we read it.

### Interesting observations

- "Count each pair once" becomes "count it at its left seat". The same trick counts equal neighbours in any list.
- Starting the best at `-1` is safe here because a count is never negative.
- Keeping `rowPairs` as its own function makes the main loop the familiar max-with-index loop.

### Common mistakes

- Counting front-and-back students as pairs.
- Counting each pair twice.
- Using `>=`, so the last best row wins.
- Reading `row[j + 1]` when `j` is the last seat.

### Edge cases our tests check

A one-column hall, an empty hall, a full hall, students only in every other column, two rows with the same best count far apart, `SSS` runs, and a 500 × 500 hall.

### Interview follow-ups

- "Front-and-back pairs count too." Add a second check, `hall[i][j]` and `hall[i + 1][j]`, owned by the upper seat.
- "Move the fewest students so no pair is left." Now in each run of `k` students in a row, `k / 2` must move: count runs instead of pairs.

**Reflection links a new idea to an old one: a grid is an array of strings, each row is a small traversal, and the rows together are one more max-with-index.**
