## Problem

**A chart has `n` rows and `m` columns, and the cell in row `i`, column `j` holds `i × j`. One side has at most 10^5 lines, the other up to 10^9. Write all `n · m` numbers in 1 sorted list, repeats included, and print its `k`-th number.**

```
Input:
4 6 15

Output:
9
```

The rows hold `1..6`, `2..12` in steps of 2, `3..18` in steps of 3 and `4..24` in steps of 4. Exactly 14 cells are at most 8 and exactly 15 cells are at most 9, so the 15th number of the sorted list is 9: the cell `3 × 3`.

## Understand The Problem

Let's not jump to code. The chart is easy to picture, but its size is not: with `10^5` rows and `10^9` columns it has `10^14` cells. So the first thing to understand is what we may **not** do.

- **The list is never built.** `10^14` numbers would take 800 TB of memory. Even sorting 1 row of `10^9` numbers is too slow.
- **The cells are not all different.** `2 × 3` and `3 × 2` and `1 × 6` and `6 × 1` are all 6. Each cell is 1 entry of the list, so 6 can fill several places.
- **"The `k`-th number" means the `k`-th entry** of that sorted list, counting repeats. In a `3 × 3` chart the list is `1, 2, 2, 3, 3, 4, 6, 6, 9`, so the 5th number is 3 and so is the 4th.
- **One side is short, the other can be long.** It is not always the rows that are short. Sample 2 has `10^9` rows and only 2 columns.

The shape of the solution, before we know it:

```
read n, m, k -> pick the short side -> find the k-th number without the list -> print it
```

> **Note:** In an interview, the first question about a "k-th smallest" task is "with or without repeats?". "The k-th different number" and "the k-th entry of the sorted list" are 2 different problems with 2 different answers. Here repeats count.

### Questions about the input

- How many rows and columns? **Each from 1 to 10^9, but the smaller of the 2 is at most 10^5.**
- Which side is short? **Either.** The code must look at both and choose.
- How big is `k`? **From 1 to `n · m`,** so up to `10^5 · 10^9 = 10^14`. That is far over `2^31 - 1`: `k` must be read into a `long long` / `long`.
- Is there more than 1 question? **No.** 1 line, 1 answer.

### Questions about the output

- What is printed? **1 integer, a number of the chart.**
- How big can it be? **Up to `n · m`,** the bottom-right cell, so up to `10^14`. 64 bits again.
- Is there always an answer? **Yes,** because `k ≤ n · m`.
- Is the answer always a real cell value? **Yes.** It is an entry of the list. (Our method finds it without listing anything, and we will check that it never returns a number that is not in the chart.)

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few examples by hand.

**Example 1:** Sample 1, `n = 4`, `m = 6`, `k = 15` → `9`.

**Why this example?** It is small enough to write out, it has many repeats (4 appears 3 times: `1 × 4`, `2 × 2`, `4 × 1`; so do 6 and 12), and the answer 9 sits in the middle of the list, not at an end.

**Example 2:** Sample 2, `n = 10^9`, `m = 2`, `k = 1999999999` → `1999999998`.

**Why this example?** The rows are the long side. A program that always loops over the rows does `10^9` steps per question. And `k` is over `2^31 - 1`, so a 32-bit `k` breaks.

**Example 3:** Sample 3, `n = 3`, `m = 3`, `k = 5` → `3`.

**Why this example?** The answer is a repeated number. The 4th and the 5th entries are both 3. A method that counts only different numbers gives a different answer.

**Example 4:** `n = 1`, `m = 1000`, `k = 777` → `777`.

**Why this example?** With 1 row the chart is just `1, 2, ..., 1000`, and the answer is `k` itself. It is a good sanity check for any formula.

Let's do Example 1 by hand, from the smallest number up. The 4 rows are:

| row | cells |
|---|---|
| 1 | 1 2 3 4 5 6 |
| 2 | 2 4 6 8 10 12 |
| 3 | 3 6 9 12 15 18 |
| 4 | 4 8 12 16 20 24 |

Merge them in order: `1, 2, 2, 3, 3, 4, 4, 4, 5, 6, 6, 6, 8, 8, 9, ...`. Let's count: 1 (1 entry), 2 (2 entries, total 3), 3 (2, total 5), 4 (3, total 8), 5 (1, total 9), 6 (3, total 12), 8 (2, total 14), 9 (1, total 15). The 15th entry is 9.

That works by hand, but only because the chart is tiny. Notice **what we actually used**: for each number we asked "how many entries are up to here?" and stopped when the total reached 15. Let's make that the tool.

**How many cells are at most `x`?** Row `i` holds `i, 2i, 3i, ..., m · i`, a sorted list. Its cells that are at most `x` are `i, 2i, ..., t · i` with `t · i ≤ x`, so `t = x / i` (integer division). But the row has only `m` cells, so the count is `min(m, x / i)`. Over all rows:

```
count(x) = min(m, x / 1) + min(m, x / 2) + ... + min(m, x / n)
```

Check on Example 1, `x = 9`: `min(6, 9) + min(6, 4) + min(6, 3) + min(6, 2) = 6 + 4 + 3 + 2 = 15`. And `x = 8`: `6 + 4 + 2 + 2 = 14`. Matches the hand count.

**A picture of `count(x)`.** Draw the chart as a grid of dots, row `i` going down and column `j` going right. The cells with `i × j ≤ x` are the dots under the curve `i × j = x`, a curve that falls steeply near the top-left corner and then flattens out. In each row the dots under the curve form a prefix of the row: columns `1` to `x / i`. Near the top the curve is beyond the right edge of the chart, so the whole row counts and the cap `m` applies. Further down the curve comes inside the chart and the row counts only `x / i` cells. So `count(x)` is the size of a staircase-shaped region in the top-left corner, and as `x` grows the staircase only grows outwards. That is monotonicity in a picture.

Observations:

- **`count(x)` is easy.** 1 term per row: O(n). Or, by symmetry, 1 term per column: O(m). We choose the short side.
- **`count(x)` never falls as `x` grows.** A cell that is at most `x` is also at most `x + 1`.
- **The `k`-th number is the smallest `x` with `count(x) ≥ k`.** If `count(x) ≥ k`, then at least `k` entries are `≤ x`, so the `k`-th entry is `≤ x`. If `count(x) < k`, fewer than `k` entries are `≤ x`, so the `k`-th entry is `> x`.
- **So the answers "is `count(x) ≥ k`?" look like `no ... no yes ... yes`.** And the switch is exactly at the answer.

That is the move of this chapter, in its "k-th smallest" form: **the question "what is the `k`-th number?" becomes "are at least `k` numbers `≤ x`?", and binary search finds the first `x` where the answer is yes.**

**A wrong turn first.** A natural first count: "the cells `≤ x` in row `i` are the multiples of `i` up to `x`, so there are `x / 1 + x / 2 + ... + x / n` of them." On Example 1 with `x = 9` that sum is `9 + 4 + 3 + 2 = 18`, not 15. **But this gives the wrong answer!** Row 1 has only 6 cells, not 9: the numbers 7, 8 and 9 are not in row 1 at all, because the chart stops at column 6. With this count, the search finds the first `x` whose uncapped count is at least 15, which is `x = 8` (`8 + 4 + 2 + 2 = 16`, while `x = 7` gives `7 + 3 + 2 + 1 = 13`), and prints 8. **Lesson: "how many multiples of `i` are at most `x`" is `x / i` only on an endless line. A row of a chart is a line with an end, so cap it: `min(m, x / i)`.**

**A second wrong turn.** "Loop over the rows, as the formula says." On Sample 2 that is `10^9` terms per count, and the binary search needs about 31 counts there: `3 · 10^10` steps. **Too slow, though correct.** By symmetry we can count by columns instead: column `j` holds `j, 2j, ..., n · j`, and `min(n, x / j)` of them are `≤ x`. Same total, but only 2 terms. **Lesson: when a formula can be written over either side, write it over the short one.**

### Brute force

The plainest correct method: the rows are `r` sorted lists, so merge them with a min-heap, like merging sorted files, and pop `k` times. (Here `r` is the short side.)

```
push (i, row i, column 1) for every line i of the short side
repeat k times: pop the smallest (v, i, j); push (i * (j + 1), i, j + 1) if j < c
print the last v popped
```

It is clearly correct: each pop takes the next entry of the sorted list. Its cost is O(r) to start and O(log r) per pop, so O(k log r) in all.

How slow is it? `k` can be `10^14`. Even at `10^8` pops per second that is 10^6 seconds, about 12 days. Building the whole list and sorting it is worse: `10^14` numbers do not fit anywhere. Our test checker uses the heap, popping from whichever end of the list is nearer to `k`, which is fast on the small tests and the samples.

Where is the waste? The heap produces every entry before the `k`-th, one by one, when we only need to know **where** the `k`-th entry is. Counting tells us "how many entries are `≤ x`" for any `x` in 1 pass, and binary search turns a few counts into the exact position.

### Optimal

**Step 1: the decision question.** For a number `x`:

```
enough(x) = "at least k cells of the chart are <= x"   (count(x) >= k)
```

We want the **smallest** `x` with `enough(x)` true.

**Step 2: monotonicity, in plain words.** Every cell that is at most `x` is also at most `x + 1`, so `count(x + 1) ≥ count(x)`. If at least `k` cells are `≤ x`, at least `k` cells are `≤ x + 1`. `enough` is `false ... false true ... true`, and the answer is the **first true**.

**Step 3: the check.** Let `r = min(n, m)` be the short side and `c = max(n, m)` the long one. Then

```
count(x) = sum over i = 1..r of min(c, x / i)
```

2 small speed-ups that keep it correct: once `x / i` is 0, every later term is 0 too, so stop; and once the running total reaches `k`, the answer to "at least `k`?" is already yes, so stop. The second one is the **cap** from the lesson, and it also keeps the total from growing far past `k`.

**Step 4: lo and hi.**

- `lo = 1`. The smallest cell is `1 × 1 = 1`, and `k ≥ 1`, so the answer is at least 1.
- `hi = n · m`. The largest cell is the bottom-right one, `n × m`, and every cell is at most that, so `count(n · m) = n · m ≥ k`: `enough(n · m)` is true. The answer is at most `n · m`. This product is up to `10^14`: compute it in 64 bits.

Tighter bounds exist, but each needs its own proof, and it does not matter: `log2(10^14) ≈ 47` checks is already tiny. A bound that is safe for a 1-line reason beats a tight bound that is wrong on 1 input.

**Why the answer is a real cell.** Let `x` be the first true: `count(x) ≥ k` but `count(x - 1) < k`. The 2 counts differ, so some cell is `≤ x` but not `≤ x - 1`: that cell equals `x`. So the search never returns a number like 7 that is missing from a `4 × 6` chart. It returns the smallest `x` with enough cells, and that `x` is always a cell value.

**Searching over values, not positions.** In the earlier chapters a binary search ran over the **indexes** of a sorted array: "which position holds the first value `≥ t`?". Here there is no array to index. So the search runs over the **values** themselves, from 1 to `n · m`, and the check replaces "look at `a[mid]`" with "count the cells `≤ mid`". The template does not change at all; only the meaning of `lo`, `hi` and `mid` does. This is the heart of "binary search on the answer": whenever you can answer "is the answer at most `x`?" without knowing the answer, the range of possible answers is a sorted array you never have to build.

**Step 5: the template.** "First true" form of the module's template:

```
lo = 1, hi = n * m, ans = hi
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if count(mid) >= k: ans = mid; hi = mid - 1
    else:               lo = mid + 1
print ans
```

Let's walk Example 1. `r = 4`, `c = 6`, `lo = 1`, `hi = 24`, `k = 15`.

| lo | hi | mid | count(mid) | ≥ 15? | then |
|---|---|---|---|---|---|
| 1 | 24 | 12 | 6 + 6 + 4 + 3 = 19 (stops at 16) | yes | ans = 12, hi = 11 |
| 1 | 11 | 6 | 6 + 3 + 2 + 1 = 12 | no | lo = 7 |
| 7 | 11 | 9 | 6 + 4 + 3 + 2 = 15 | yes | ans = 9, hi = 8 |
| 7 | 8 | 7 | 6 + 3 + 2 + 1 = 12 | no | lo = 8 |
| 8 | 8 | 8 | 6 + 4 + 2 + 2 = 14 | no | lo = 9 |

Now `lo = 9 > hi = 8`, and `ans = 9`. 5 counts of 4 terms each, instead of building 24 cells. For `mid = 12` the count stops after 3 rows at `6 + 6 + 4 = 16`, because 16 is already at least 15; the 4th row is never needed.

And Sample 2: `r = 2` (the columns), `c = 10^9`, `hi = 2 · 10^9`. For `x = 1999999998`: column 1 gives `min(10^9, 1999999998) = 10^9`, column 2 gives `min(10^9, 999999999) = 999999999`, total `1999999999 ≥ k`. For `x = 1999999997`: `10^9 + 999999998 = 1999999998 < k`. So the answer is 1999999998, found with about 31 counts of 2 terms.

> **Note:** The chapter keeps 1 template: closed range, `while (lo <= hi)`, `mid = lo + (hi - lo) / 2`. Here `lo + hi` would be at most `2 · 10^14`, so `(lo + hi) / 2` would not overflow 64 bits either, but writing `lo + (hi - lo) / 2` every time means you never have to check.

**C++.**

```cpp
long long cells_upto(long long x, long long r, long long c, long long k) {
    long long total = 0;
    for (long long i = 1; i <= r; i++) {
        long long t = x / i;
        if (t == 0) break;
        total += (t < c ? t : c);
        if (total >= k) break;
    }
    return total;
}
// in main:
long long r = (n < m ? n : m), c = (n < m ? m : n);
long long lo = 1, hi = n * m, ans = hi;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (cells_upto(mid, r, c, k) >= k) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
```

Every variable is `long long`: `n`, `m` and `k` too. `n * m` with `int n, m` would overflow before it is stored, even into a `long long hi`.

**Java.**

```java
static long cellsUpto(long x, long r, long c, long k) {
    long total = 0;
    for (long i = 1; i <= r; i++) {
        long t = x / i;
        if (t == 0) break;
        total += Math.min(t, c);
        if (total >= k) break;
    }
    return total;
}
// in main:
long r = Math.min(n, m), c = Math.max(n, m);
long lo = 1, hi = n * m, ans = hi;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (cellsUpto(mid, r, c, k) >= k) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
```

Read all 3 numbers with `nextLong()`. An `int total` here would wrap around silently once the count passes `2,147,483,647`, which happens easily: `count(x)` for a large `x` is close to `n · m`.

**Why is it correct?** `count(x)` is exactly the number of cells `≤ x` (each line contributes its first `min(c, x / i)` cells). `count(x) ≥ k` is monotone in `x`. The answer lies in `[1, n · m]`. The first true `x` is the `k`-th entry of the list, because fewer than `k` entries are below it and at least `k` are at most it.

**Complexity boxes.** The heap is O(k log r), up to about `10^15`. What could be better? The check is O(r) with `r ≤ 10^5`, and binary search over `[1, 10^14]` needs `log2(10^14) ≈ 47` checks: about `4.7 · 10^6` steps. Could the check be faster? Yes, with a trick that groups the `i` with the same `x / i` (O(√x) per count), but O(r) is already plenty here.

## Writing The Solution

If the count and the table above are clear, the code is short. Sanity checks first:

- Are `n`, `m`, `k`, `lo`, `hi`, `mid` and the count all 64-bit?
- Does the count loop over the **short** side and cap each term at the **long** side?
- Is the cap `min(c, x / i)`, not just `x / i`?
- Does the count stop when it reaches `k` (and when `x / i` becomes 0)?
- Is the comparison `count(mid) >= k`, with `>=`?
- Is it "first true": `ans = mid; hi = mid - 1` in the true branch?
- Is `hi = n * m` computed from 64-bit values?

**Test it against the brute force.** A stress loop over all charts up to `8 × 8` and every `k` compares the binary search with "build the list and sort". The missing cap fails on most charts with `k` near the end of the list (large `x` makes `x / 1` overshoot the row length). The 32-bit count does not show up on small charts at all; it needs a test where the count passes `2^31`, and our hidden tests have several (`k` above `2^31` with `10^5 × 10^9` charts).

**What the overflow looks like.** Take `n = 10^5`, `m = 10^9` and a `k` above `2^31`. For a large `mid`, like `mid = 10^14`, every row is full, and the true count is `10^5 · 10^9 = 10^14`. In a Java `int`, that total wraps around to `276447232`, a number below many values of `k`. The search then believes "too few cells", moves `lo` up past the answer, and prints a number far too large. Nothing crashes. In C++ the same `int` overflow is undefined behaviour, which is worse: the program may print anything. 64-bit counts fix both, and the early stop at `k` keeps the total close to `k` anyway.

**About the input.** It is 1 line, so input speed does not matter. The time goes into the about 47 counts of up to `10^5` steps; in Python that is a few hundred milliseconds, in C++ a few milliseconds.

[[code-tabs]]

All 5 versions are the same program: choose the short side, count with a cap and an early stop, and the "first true" loop. In JavaScript, numbers are exact up to about `9 · 10^15`, and every value here stays at most `10^14`, so plain numbers work; `Math.floor(x / i)` gives the integer division.

## Testing / Reflection

Let's run the code on Sample 1 and watch each count of the binary search.

[[visual:times-table-dry-run]]

The search tries `x = 12` (enough), 6 (too few), 9 (enough), 7 and 8 (too few). The smallest `x` with at least 15 cells is 9.

**Time complexity:** `log(range)` checks, where the range is `[1, n · m]`, at most `10^14` numbers, so about 47 checks, times O(min(n, m)) per check: O(min(n, m) · log(n · m)), about `4.7 · 10^6` steps at the limits.

**Space complexity:** O(1). We never store the chart, a row, or the list.

Interesting observations:

- **The `k`-th smallest is the first `x` with `count(x) ≥ k`.** This turns any "k-th smallest of a huge implicit set" into "count how many are `≤ x`", and counting is often easy when listing is impossible.
- **Monotone because counts only grow.** The proof is 1 sentence: a cell `≤ x` is also `≤ x + 1`.
- **The first true is a real value.** `count(x) > count(x - 1)` means some cell equals `x`. No extra check is needed.
- **Choose the side.** The same count has a short form and a long form. `10^5` versus `10^9` per check is the difference between milliseconds and minutes.
- **Cap, then count.** `x / i` counts multiples on an endless line; a row ends after `c` cells.

How we tested it:

- The heap brute, popping from the nearer end, checks every small test and all 3 samples.
- Charts with the rows long (`10^9 × 10^5`, `10^9 × 2`) and with the columns long catch looping over the wrong side.
- `k` above `2^31` on `10^5 × 10^9` charts catches a 32-bit `k` or count.
- `k` near the end of a square chart catches the missing cap.
- `k = 1` and `k = n · m` give the answers 1 and `n · m` (up to `10^14`).
- 1-row and 1-column charts give the answer `k`.

Common mistakes:

- Counting `x / i` without the cap at the row length.
- Keeping the count, `k` or `n · m` in 32 bits.
- Looping over the long side.
- Using "last true" moves (`lo = mid + 1` in the true branch): the search then runs up to `hi` and prints `n · m` for every `k`.
- Trying to build the list or merge the rows `k` times.

Related problems in this chapter: `kth-closest-height-gap` (the k-th smallest of all pair gaps, counted with 2 pointers), `kth-cheapest-combo-meal` (the k-th smallest sum of 2 lists, the same "count `≤ x`" idea) and `kth-in-sorted-price-grid` (a grid with sorted rows and columns but no formula, counted with a staircase walk).

Interview follow-ups:

- **What if repeats count only once?** Then the question is the `k`-th **different** product, and `count(x)` must count different values `≤ x`, which is much harder. Ask early.
- **What if both sides are up to `10^9`?** Count with the grouping trick: for `i` from 1 to `x`, the value `x / i` takes only about `2√x` different values, and a whole block of `i` with the same value is added at once.
- **What if there are `q` questions with different `k` on 1 chart?** Each question is its own binary search: `q · 47 · min(n, m)` steps.
- **What about the `k`-th largest?** It is the `(n · m - k + 1)`-th smallest.
- **What if you must also name a cell that holds the answer?** After the search, walk the short side once and find an `i` that divides the answer with `answer / i ≤ c`. That line has the answer in column `answer / i`. Such an `i` always exists, because the answer is a cell value.
- **What if the chart holds `i + j` instead of `i × j`?** Then `count(x)` is a sum of `min(c, max(0, x - i))` over the rows, still monotone, still a binary search.

**Revision card:** `count(x)` = sum over the short side of `min(long side, x / i)`, capped at `k`; the answer is the first `x` with `count(x) ≥ k`; monotone because a cell `≤ x` is `≤ x + 1`; `lo = 1`, `hi = n · m` (64-bit); first true; O(min(n, m) · log(n · m)).

**When the list is too big to build, do not look for the `k`-th item: count how many items are at most `x`, and let binary search find the first `x` where the count reaches `k`.**
