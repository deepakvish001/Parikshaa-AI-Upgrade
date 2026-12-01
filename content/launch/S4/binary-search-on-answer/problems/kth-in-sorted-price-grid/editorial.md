## Problem

**Given `n` rows with a base price `s[i]` and a per-night price `d[i]`, both non-decreasing, the card has `n · n` prices `P[i][j] = s[i] + (j - 1) · d[i]` for `j = 1..n`. Print the `k`-th smallest of them, counting equal prices separately.**

```
Input:
4 9
-5 1
-2 2
0 2
3 4

Output:
2
```

The card of this sample is:

```
row 1:  -5  -4  -3  -2
row 2:  -2   0   2   4
row 3:   0   2   4   6
row 4:   3   7  11  15
```

Every row grows to the right and every column grows downward. Written in order, the 16 prices are `-5 -4 -3 -2 -2 0 0 2 2 3 4 4 6 7 11 15`. Place 9 holds `2`, so the answer is `2`.

## Understand The Problem

Let's not jump to code. This is a ⭐ stretch problem: the code is about 25 lines, but every line has a reason, and 4 of them hide a classic mistake. Let's read the statement 1 piece at a time.

- **The card is a grid of `n × n` prices.** Row `i` is a hotel class, column `j` is a stay with `j - 1` extra nights.
- **A price is a formula, not a number in the input.** The input gives only `s[i]` and `d[i]` for each row, `2n` numbers. The card itself has `n · n` cells, up to `9 · 10^8` of them. **This is important**: we are not allowed to assume we can look at every cell.
- **Rows are sorted.** In row `i`, the price grows by `d[i] ≥ 0` per column, so it never goes down from left to right.
- **Columns are sorted.** In column `j`, row `i + 1` costs `s[i + 1] + (j - 1) · d[i + 1]`, and both parts are at least those of row `i`. So the price never goes down from top to bottom.
- **Prices can be negative.** `s[i]` can be as low as `-10^9`. So "the smallest price is at least 0" is false here.
- **Prices can be large.** The bottom-right cell can be `10^9 + 29999 · 10^9`, about `3 · 10^13`. That does not fit in a 32-bit `int`.
- **Equal prices count separately.** If the price `2` appears 3 times, it takes 3 places in the sorted list.

> **Note:** "Sorted rows and sorted columns" does **not** mean "sorted in reading order". In the sample, row 2 ends with `4`, but row 3 starts with `0`: reading on, the prices go down. The `k`-th cell you read left to right, top to bottom, is usually **not** the `k`-th smallest price. Keep this in mind; it is the first wrong turn below.

The shape of the program:

```
read n, k and the n pairs (s[i], d[i])
find the price that sits at place k of the sorted card
print it
```

### Questions about the input

- How big is `n`? **Up to `3 · 10^4`.** So the card has up to `9 · 10^8` cells.
- How big is `k`? **From 1 to `n · n`.** `k = 1` asks for the cheapest cell, `k = n · n` for the costliest.
- Can a price be below zero? **Yes,** down to `-10^9` (when `s[1] = -10^9`).
- How large can a price be? **About `3 · 10^13`.** `(n - 1) · d[n]` alone is `29999 · 10^9`.
- Can `d[i]` be 0? **Yes.** Then the whole row has the same price.
- Are prices different? **No.** Equal prices are common: flat rows, equal rows, and different rows that meet at the same value.

### Questions about the output

- What is printed? **1 integer, a price.** Not a row, not a column.
- Is the answer always on the card? **Yes,** it is the value at place `k` of the sorted card, so it is the price of some cell.
- Can there be no answer? **No.** `1 ≤ k ≤ n · n`, so place `k` always exists.

These answers are short, but each one changes the code. "`9 · 10^8` cells" rules out writing the card down. "Below zero" decides where the search starts. "`3 · 10^13`" decides the type. "Equal prices count separately" decides whether we compare with `>=` or `>`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few inputs by hand. Every idea below will be tested on them.

**Example 1:** Sample 1, the `4 × 4` card above, `k = 9` → `2`.

**Why this example?** It has negative prices, equal prices (`-2`, `0`, `2` and `4` appear twice each), and the answer sits right where a run of equal prices ends: exactly 9 prices are at most `2`. Any `>=` versus `>` slip shows up here.

**Example 2:** Sample 2, `n = 3`, `k = 4`, rows `(-9, 0)`, `(-9, 3)`, `(-1, 3)` → `-9`.

**Why this example?** The card is `-9 -9 -9 / -9 -6 -3 / -1 2 5`. The price `-9` fills places 1 to 4, so the answer is negative and it is a price that appears 4 times. A search that starts at 0 can never print it.

**Example 3:** Sample 3, `n = 3`, `k = 9`, all rows `(1000000000, 1000000000)` → `3000000000`.

**Why this example?** The answer is more than `2^31 - 1 = 2147483647`. Any program that keeps prices in a 32-bit `int` prints a negative number here.

**Example 4:** `n = 3`, `k = 6`, rows `(0, 1)`, `(1, 1)`, `(2, 1)` → `2`.

**Why this example?** The card is `0 1 2 / 1 2 3 / 2 3 4`, sorted `0 1 1 2 2 2 3 3 4`. The price `2` takes places 4, 5 and 6, so exactly 6 prices are at most `2`. A program that waits for "more than `k`" prices goes past it to `3`.

**Example 5:** `n = 3`, `k = 5`, rows `(-4, 0)`, `(2, 0)`, `(2, 0)` → `2`.

**Why this example?** Every row is flat. The card holds only 2 different prices, `-4` (3 times) and `2` (6 times), with a big gap between them. The search will try prices like `-1` that are not on the card at all, and we must be sure it still ends on a real price.

Let's do Example 1 by hand, from the start. We want place 9. Instead of sorting, let's ask a simpler question for a few prices `x`: **how many cells cost at most `x`?** Call it `count(x)`.

- `x = 5`: row 1 has 4 cells `≤ 5`, row 2 has 4, row 3 has 3 (`0 2 4`), row 4 has 1 (`3`). `count(5) = 12`.
- `x = 2`: row 1 has 4, row 2 has 3 (`-2 0 2`), row 3 has 2 (`0 2`), row 4 has 0. `count(2) = 9`.
- `x = 1`: row 1 has 4, row 2 has 2 (`-2 0`), row 3 has 1 (`0`), row 4 has 0. `count(1) = 7`.

`count(2) = 9 ≥ 9`, but `count(1) = 7 < 9`. So at least 9 prices are `≤ 2`, and fewer than 9 are `≤ 1`. Place 9 must hold a price that is `≤ 2` and not `≤ 1`: that is `2`. We found the answer without sorting anything.

Observations:

- **`count(x)` never goes down when `x` grows.** A cell that costs at most `x` also costs at most `x + 1`.
- **The answer is the first `x` with `count(x) ≥ k`.** In Example 1, `count(1) = 7` and `count(2) = 9`, so the first price that reaches 9 is `2`.
- **We never need the sorted list.** We only need to count, and counting cells `≤ x` in a sorted grid is easy.
- **In each row, the cells `≤ x` are a prefix.** Because the row is sorted, they are the first few cells of the row.
- **That prefix gets shorter (or stays the same) as we go down.** In Example 1 the prefix lengths for `x = 2` are `4, 3, 2, 0`. This is the columns being sorted.

### A wrong turn: read the card row by row

"Rows are sorted and columns are sorted, so the card is sorted. Place `k` is the `k`-th cell when I read it left to right, top to bottom." Run it on Example 1: the cells in reading order are `-5 -4 -3 -2 -2 0 2 4 0 ...`; the 9th is `0`. The program prints **`0`. But this gives the wrong answer!** The answer is `2`.

**Lesson: a grid with sorted rows and sorted columns is only partly sorted.** Row 2 has `2 4` before row 3 has `0`. Never trust the reading order; trust only what the statement promises.

### A second wrong turn: start the search at 0

The chapter's problems so far searched speeds, capacities and sizes, and those are never negative. A learner writes `lo = 0` out of habit. Run it on Example 2: `count(0) = 7 ≥ 4`, so the search shrinks toward 0 and stops there, because it never tries a price below `lo`. The program prints **`0`. But this gives the wrong answer!** The answer is `-9`.

**Lesson: `lo` must be a price that is surely not more than the answer.** Here the safe choice is the cheapest cell, `P[1][1] = s[1]`, which can be negative.

### A third wrong turn: keep prices in `int`

`s[i]` and `d[i]` both fit in an `int`, so a learner reads them into `int` and writes `s[i] + (j - 1) * d[i]`. Run it on Example 3: the cell in column 3 is `1000000000 + 2 · 1000000000 = 3000000000`, which wraps to `-1294967296` in a 32-bit `int`. The upper end `hi` wraps too, and the Java version prints **`-1294967296`. But this gives the wrong answer!** The answer is `3000000000`.

**Lesson: the inputs fitting in `int` does not mean the values you compute do.** Before writing a formula, bound it: `(n - 1) · d[n] ≤ 29999 · 10^9 ≈ 3 · 10^13`. That needs `long long` in C++ and `long` in Java, and the multiplication must happen in 64 bits.

### A fourth wrong turn: wait for more than `k`

Another slip is the test `count(x) > k`, "more than `k` prices are `≤ x`". Run it on Example 4: `count(2) = 6`, which is not more than 6, so the search goes on to `3`, where `count(3) = 8 > 6`. The program prints **`3`. But this gives the wrong answer!** The answer is `2`.

**Lesson: "place `k` holds a price `≤ x`" means "at least `k` prices are `≤ x`".** The test is `count(x) ≥ k`. With `> k` you find place `k + 1`, which is the same price only by luck.

### Brute force

The plainest correct program writes down every price, sorts them, and takes place `k`:

```
prices = []
for i in 1..n:
    for j in 1..n:
        prices.append(s[i] + (j - 1) * d[i])
sort prices
print prices[k]            # 1-based place k
```

It is correct by definition: it is the statement's own sorted list.

How slow is it? For `n = 3 · 10^4` the list has `9 · 10^8` prices. At 8 bytes each that is about **7.2 GB of memory**, against a limit of 256 MB, before sorting even starts. Sorting would then take about `9 · 10^8 · 30 ≈ 2.7 · 10^10` comparisons. It is hopeless on 2 counts: memory and time.

A smarter-looking slow idea is to **merge the rows with a min-heap**: put the first cell of every row into a heap, pop the smallest, push the next cell of its row, and repeat `k` times. It uses only O(n) memory. But it does `k` pops, and `k` can be `9 · 10^8`; with `log2(3 · 10^4) ≈ 15` steps per pop, that is about `1.35 · 10^10` steps. Our C++ version of it runs for more than 10 seconds on the large tests, against a limit of 1 second.

A third slow idea uses the count from the hand run, but tries every price: `x = s[1], s[1] + 1, s[1] + 2, ...` until `count(x) ≥ k`. That is correct, but the prices span up to `3 · 10^13` values. Even at 1 nanosecond per try, that is 8 hours.

All 3 slow ideas share 1 problem: they walk through the answers 1 at a time, either the places (heap) or the prices (scan). We need to jump.

### Optimal

**The decision question.** Instead of "what is the price at place `k`?", ask, for 1 given price `x`:

> **Can place `k` be bought with `x` rupees?** That is: are at least `k` cells priced at most `x`? In symbols, is `count(x) ≥ k`?

**It is monotone.** If `x` works, `x + 1` works: every cell that costs at most `x` also costs at most `x + 1`, so `count(x + 1) ≥ count(x) ≥ k`. So as `x` runs over all prices, the answers look like `no, no, ..., no, yes, yes, ..., yes`. There is 1 switch point, and binary search finds it in `log2` of the range steps.

**The first "yes" is exactly place `k`.** Call `v` the price at place `k` of the sorted card. 2 short facts:

- `count(v) ≥ k`: places 1 to `k` all hold prices `≤ v`, because the list is sorted. So `v` is a "yes".
- For every `x < v`, `count(x) < k`: places `k` to `n · n` all hold prices `≥ v > x`, so at most `k - 1` cells are `≤ x`. So every smaller price is a "no".

So the first "yes" is `v`, the answer, even when `v` appears many times and even when the search tries prices that are not on the card. In Example 5, `count(-4) = 3`, `count(-1) = 3` and `count(1) = 3`, all below 5, while `count(2) = 9 ≥ 5`. Every price from `-4` to `1` is a "no", the prices `-3` to `1` are not even on the card, and the first "yes" is `2`, a real price, exactly as the proof says.

**Choosing `lo` and `hi`.** The search runs over `lo..hi`, closed on both ends, and we must be sure the answer is inside.

- `lo = P[1][1] = s[1]`, **the cheapest cell**. Every price is at least `s[1]`, because rows and columns grow from the top-left corner. So the answer is `≥ lo`. It can be negative, and that is fine.
- `hi = P[n][n] = s[n] + (n - 1) · d[n]`, **the costliest cell**. Every cell is `≤ hi`, so `count(hi) = n · n ≥ k`: `hi` is a "yes", and the answer is `≤ hi`.

Since `hi` is surely a "yes", we can start with `ans = hi`; the search will lower it. Both ends are real prices, so the range is as tight as it can be without more work. In the worst case `hi - lo` is about `3 · 10^13 + 10^9`, and `log2` of that is about 45: **at most about 45 checks**.

**What other choices of `lo` and `hi` would do.** It helps to see why the tight range is the right habit.

- `lo = 0` is wrong, as the second wrong turn showed: the answer can be below it.
- `lo = -10^9` is safe: no price is below `-10^9`. It only adds a few checks when `s[1]` is larger.
- `hi = 10^9` is wrong: the costliest cell can be about `3 · 10^13`. When the answer is above `10^9`, no `mid` is ever a "yes", and the program prints its starting `ans`, whatever that was.
- `hi = 2 · 10^18` is safe for the answer, but now you must think about overflow everywhere: `mid` is huge, and `(j - 1) * d[i] > mid` is still fine, but a careless `lo + hi` or `mid + 1` near `9.2 · 10^18` is not. It also costs about 61 checks instead of 45.

So the rule from the lesson applies: **`lo` must be a value that is surely not more than the answer, `hi` a value that is surely a "yes", and both should be as close to the real values as is cheap to compute.** Here the corner cells are exact and free.

**Why not binary search on the place?** The places `1..n · n` are sorted by definition, so it is tempting to binary search on them. But to test a place `p` we would need the price at place `p`, which is exactly the question we cannot answer. Searching on the price works because the opposite question, "how many places hold a price `≤ x`?", is the one we can answer quickly. When 1 direction is hard and the other is easy, search in the direction of the easy question.

The search is the chapter's "first true" template:

```
lo = s[1], hi = s[n] + (n - 1) * d[n], ans = hi
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if count(mid) >= k:
        ans = mid, hi = mid - 1      # mid works; look for a smaller one
    else:
        lo = mid + 1                 # mid is too cheap
print ans
```

`mid = lo + (hi - lo) / 2` is the safe way to take the middle. Here `lo + hi` would fit in 64 bits anyway, but the habit costs nothing. There is 1 more reason it is good here: `hi - lo` is never negative, so the division rounds down in every language, even when `lo` and `hi` are both negative.

**The check: counting cells `≤ x` with a staircase.** For row `i`, let `c[i]` be the number of its cells that cost at most `x`. Because the row is sorted, those cells are the first `c[i]` of the row. And `count(x) = c[1] + c[2] + ... + c[n]`.

The key fact: **`c[i + 1] ≤ c[i]`**. Proof: take any column `j > c[i]`. Then `P[i][j] > x`, and the column is sorted, so `P[i + 1][j] ≥ P[i][j] > x`. So every column after `c[i]` is too costly in row `i + 1` as well, and row `i + 1` has at most `c[i]` cheap cells.

So we can keep 1 pointer `j`, start it at `n`, and walk down the rows:

```
j = n, total = 0
for i in 1..n:
    while j > 0 and P[i][j] > x:
        j = j - 1                    # this column is too costly from now on
    total = total + j                # row i has j cells <= x
```

`j` only moves left, at most `n` times in all, and the row loop runs `n` times. So **1 check is O(n)**, about `2n = 6 · 10^4` steps, and we compute each `P[i][j]` on the spot from `s[i]` and `d[i]`: the card is never stored.

The walk traces the border between "cheap" and "costly" cells, which looks like a staircase going down and to the left. For Example 1 and `x = 2`, the cheap cells are marked with `*`:

```
row 1:  -5*  -4*  -3*  -2*     j = 4
row 2:  -2*   0*   2*   4      j = 3
row 3:   0*   2*   4    6      j = 2
row 4:   3    7   11   15      j = 0
```

**The staircase on Example 4.** The card is `0 1 2 / 1 2 3 / 2 3 4` and we check `x = 2`. Start `j = 3`. Row 1: `P[1][3] = 2 ≤ 2`, so `j` stays 3, `total = 3`. Row 2: `P[2][3] = 3 > 2`, so `j = 2`; `P[2][2] = 2 ≤ 2`, stop moving, `total = 5`. Row 3: `P[3][2] = 3 > 2`, so `j = 1`; `P[3][1] = 2 ≤ 2`, `total = 6`. So `count(2) = 6 ≥ 6`: a "yes". Then `x = 1`: row 1 moves to `j = 2` (`P[1][3] = 2 > 1`, `P[1][2] = 1 ≤ 1`), `total = 2`; row 2 moves to `j = 1` (`P[2][2] = 2 > 1`, `P[2][1] = 1`), `total = 3`; row 3 moves to `j = 0` (`P[3][1] = 2 > 1`), and the loop stops. `count(1) = 3 < 6`: a "no". So the answer is `2`. Notice that the pointer moved left at most once per row here, and never once to the right.

**Why the pointer never has to move right.** This is the whole speed of the method, so let's say it once more in plain words. When the pointer leaves a column `j` in row `i`, it is because `P[i][j] > x`. Every row below has a price in column `j` at least as large, so that column is too costly for every row below as well. A column, once rejected, stays rejected. So the total number of left moves over the whole check is at most `n`, the number of columns, no matter how many rows there are.

**2 small improvements.** First, when `j` reaches 0, every row below has 0 cheap cells too (by `c[i + 1] ≤ c[i]`), so we can stop the loop. Second, **cap the count**: the decision only asks "at least `k`?", so the moment `total ≥ k` we can return. This saves time, and it keeps `total` from growing large; with `n · n ≤ 9 · 10^8` it would fit in 64 bits anyway, but in problems with bigger counts the cap is what keeps the sum safe.

**Overflow, once more.** `P[i][j] = s[i] + (j - 1) · d[i]`. The product is up to `29999 · 10^9 ≈ 3 · 10^13`, so `j` or `d[i]` must be 64-bit before the multiplication. In C++, store `s`, `d` and `j` as `long long`. In Java, `long`. In Python there is nothing to do. In JavaScript, plain numbers are exact up to `2^53 ≈ 9 · 10^15`, far above `3 · 10^13`.

Let's run the whole thing on Example 1. `lo = -5`, `hi = 3 + 3 · 4 = 15`, `ans = 15`, `k = 9`.

1. `mid = -5 + (15 - (-5)) / 2 = 5`. Staircase: row 1 adds 4, row 2 adds 4 (`total = 8`), row 3: `P[3][4] = 6 > 5`, so `j = 3`, `P[3][3] = 4 ≤ 5`, add 3: `total = 11 ≥ 9`, return 11. Yes: `ans = 5`, `hi = 4`.
2. `mid = -5 + 9 / 2 = -1`. Row 1: `-2 ≤ -1`, add 4. Row 2: `4, 2, 0` are `> -1`, so `j = 1`; `-2 ≤ -1`, add 1: `total = 5`. Row 3: `P[3][1] = 0 > -1`, so `j = 0`: stop. `5 < 9`. No: `lo = 0`.
3. `mid = 0 + 4 / 2 = 2`. Row 1 adds 4, row 2 adds 3 (`total = 7`), row 3 adds 2: `total = 9 ≥ 9`. Yes: `ans = 2`, `hi = 1`.
4. `mid = 0 + 1 / 2 = 0`. Row 1 adds 4, row 2 adds 2 (`-2 0`), row 3 adds 1 (`0`), row 4: `3 > 0`, `j = 0`. `total = 7 < 9`. No: `lo = 1`.
5. `mid = 1`. The same 7 cells. No: `lo = 2`.

Now `lo = 2 > hi = 1`, and the loop ends with `ans = 2`. 5 checks for a range of 21 prices; `log2 21 ≈ 4.4`, so 5 is right.

And Example 2, where the answer is negative: `lo = -9`, `hi = -1 + 2 · 3 = 5`, `k = 4`. `mid = -2`: row 1 adds 3, row 2 adds 3 (`-9 -6 -3`), total 6 ≥ 4, yes, `hi = -3`. `mid = -6`: 3 + 2 = 5, yes, `hi = -7`. `mid = -8`: row 1 adds 3, row 2 adds 1 (`-9`), total 4 ≥ 4, yes, `hi = -9`. `mid = -9`: the same 4 cells, yes, `ans = -9`, `hi = -10`. The loop ends: `-9`. The answer was at the very bottom of the range, and `lo = s[1] = -9` made sure it was inside.

**Here is the program's core in C++.** `s`, `d`, `n` and `k` are globals so that the check can read them.

```cpp
long long countAtMost(long long x) {
    long long j = n;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        while (j > 0 && s[i] + (j - 1) * d[i] > x) j--;
        if (j == 0) break;
        total += j;
        if (total >= k) return total;
    }
    return total;
}

// in main, after reading:
long long lo = s[0];
long long hi = s[n - 1] + (long long)(n - 1) * d[n - 1];
long long ans = hi;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (countAtMost(mid) >= k) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
cout << ans << '\n';
```

**And in Java.**

```java
static long countAtMost(long x) {
    long j = n;
    long total = 0;
    for (int i = 0; i < n; i++) {
        while (j > 0 && s[i] + (j - 1) * d[i] > x) j--;
        if (j == 0) break;
        total += j;
        if (total >= k) return total;
    }
    return total;
}

// in main, after reading:
long lo = s[0];
long hi = s[n - 1] + (long) (n - 1) * d[n - 1];
long ans = hi;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (countAtMost(mid) >= k) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
System.out.println(ans);
```

The code is 0-based: row `i` of the program is row `i + 1` of the statement, and column `j` (1-based, `1..n`) costs `s[i] + (j - 1) * d[i]`. `j` is `long long` / `long` on purpose: `(j - 1) * d[i]` is then a 64-bit product. `(long long)(n - 1)` does the same for `hi`, where `n` is an `int`.

> **Note:** Each row here is an arithmetic sequence, so `c[i]` also has a formula: 0 if `x < s[i]`, `n` if `d[i] = 0`, else `min(n, (x - s[i]) / d[i] + 1)`. It works, but it has 2 traps: dividing by `d[i] = 0`, and dividing a negative number (C++ and Java round toward zero, Python rounds down). The staircase has neither trap, and it works for any grid with sorted rows and columns, even one given cell by cell. Another aside: the same search can be written half-open, `while (lo < hi)` with `hi = mid` on a "yes"; this chapter keeps the closed form everywhere so there is only 1 template to remember.

**How much work is this?** At most about 45 checks of about `6 · 10^4` steps each: about `2.7 · 10^6` steps. Against `1.35 · 10^10` for the heap and 7 GB for sorting.

## Writing The Solution

If the decision question and the staircase are clear, the code is short. Sanity checks first:

- Are `s`, `d`, the pointer `j`, `lo`, `hi`, `mid` and `ans` all 64-bit in C++ and Java?
- Is `lo = s[1]` (the cheapest cell), not 0?
- Is `hi = s[n] + (n - 1) · d[n]` (the costliest cell), computed in 64 bits?
- Is the test `count(mid) >= k`, with `ans = mid; hi = mid - 1` on a "yes" and `lo = mid + 1` on a "no"?
- Does the staircase start at `j = n` once per check, not once per row?
- Does the pointer only move left, with `while (j > 0 && P[i][j] > x)`?
- Does sample 1 print `2`, sample 2 `-9`, and sample 3 `3000000000`?

**About reading.** The input is only `2n + 2` numbers, at most about `6 · 10^4`, so speed of input does not matter much. Still, use `ios::sync_with_stdio(false)` in C++, the `In` class in Java and `sys.stdin.buffer.read().split()` in Python, as always.

**About the cap.** `if (total >= k) return total;` returns a number that may be smaller than the real count. That is fine: the caller only compares it with `k`. If you ever print `count(x)` while debugging, remember it is capped.

**What each version does.** All 5 versions run the same search and the same staircase. Python computes `s[i] + (j - 1) * d[i]` with its big integers, and the C version uses `long long` throughout. The JavaScript version uses plain numbers, which are exact here because every price is below `2^53`.

**What a failing test tells you.** If sample 2 fails with `0`, look at `lo`. If sample 3 fails with a negative number, look at the types, and at the product `(j - 1) * d[i]` in particular. If Example 4 prints `3`, look at `>=` in the test. If a large test times out, check that `j` is set to `n` once per check, before the row loop, and not inside it.

**Test it against the brute force.** A stress loop with `n` from 1 to 8, small `s` in `-10..10` and small `d` in `0..3` (so equal prices are everywhere), and every `k` from 1 to `n · n`, compares the search with "write down, sort, take place `k`". Because small `d` makes many ties, this catches a `>` in place of `>=` at once. Add a few rows with `d = 0` and a few cards where all `s` are negative.

[[code-tabs]]

All 5 versions binary search on the price from the cheapest to the costliest cell, and count the cells `≤ mid` with the staircase, capped at `k`.

## Testing / Reflection

Let's run the code on Sample 1 and watch every check.

[[visual:tour-card-kth-dry-run]]

The search tries `5` (enough, 11 or more cells), `-1` (5 cells, too few), `2` (9 cells, enough), `0` and `1` (7 cells each, too few). The first enough price is `2`. Each check walks the staircase once; none of them looks at all 16 cells.

**Time complexity:** O(n · log R), where `R = P[n][n] - P[1][1] + 1` is the number of prices in the range. Each check is O(n) (the staircase moves at most `n` times left and `n` times down), and the search makes `floor(log2 R) + 1` checks: at most about 45 for `R ≈ 3 · 10^13`. In numbers: about `45 · 6 · 10^4 ≈ 2.7 · 10^6` steps. This is the chapter's rule, log(range) × check.

**Space complexity:** O(n) for `s` and `d`. The card itself is never stored.

Interesting observations:

- **Searching on the value, not on the place.** We cannot binary search on places, because we do not have the sorted list. But we can binary search on prices, because for each price we can count.
- **"k-th smallest" is a "first true" in disguise.** The k-th smallest value is the smallest `x` with `count(x) ≥ k`. The same idea works for any list you can count without storing: a times table, all pair sums of 2 lists, all pair differences.
- **Sorted rows and columns give a staircase.** The cheap cells form a shape that only shrinks as you go down, so 1 pointer walks it in O(n).
- **`lo` and `hi` come from the problem, not from habit.** Here the cheapest and costliest cells are free to compute, and they handle negative prices without any special case.
- **The answer is always a real price**, even though the search tries prices that are not on the card. The proof is 2 lines: the answer is a "yes", and everything below it is a "no".
- **The inputs fit in `int`; the prices do not.** Bound every formula before you pick its type.

How we tested it:

- The brute force (write down, sort, take place `k`) checked every small and medium test.
- Cards with small `d` and few different `s` values make ties everywhere and catch `count(x) > k`.
- Cards with all `s` negative, and `k = 1` with `s[1] = -10^9`, catch a search that starts at 0.
- Cards with `d` up to `10^9` and `n` up to `3 · 10^4`, plus the edge test whose answer is exactly `2^31 = 2147483648`, catch 32-bit prices.
- `k = 1` and `k = n · n` check both ends of the range; flat rows (`d = 0`) check rows that are all 1 price.
- Large cards with `k` near `n · n / 2` and `k = n · n` make the heap merge do up to `9 · 10^8` pops and time out.

Common mistakes:

- Reading the card row by row and taking the `k`-th cell.
- Starting the search at `lo = 0` when prices can be negative.
- Computing `s[i] + (j - 1) * d[i]` in 32 bits, or computing `(n - 1) * d[n - 1]` with 2 `int`s before storing it in a `long long`.
- Testing `count(x) > k` instead of `count(x) >= k`.
- Resetting the staircase pointer `j = n` on every row, which makes a check O(n^2).
- Dividing by `d[i]` without handling `d[i] = 0`, if you use the formula instead of the staircase.
- Writing down all `n · n` prices, or merging them with a heap `k` times.

Related problems in this chapter: `kth-in-times-table` (the same "k-th by counting" idea on the grid `i · j`), `kth-cheapest-combo-meal` (the grid of all sums `a[i] + b[j]`, counted by 2 pointers) and `kth-closest-height-gap` (the k-th smallest pair difference). From an earlier chapter, `count-sorted-grid-at-most` is exactly the staircase count, done for many budgets.

Interview follow-ups:

- **What if the grid is given cell by cell, `n ≤ 300`?** The same search and staircase work, with `P[i][j]` read from the array. Sorting all `n^2` values also works there (O(n^2 log n)); the binary search uses O(1) extra memory.
- **What if rows have different lengths `m[i]`?** The staircase still works if the columns stay sorted where they exist; start `j` at the row's own length when that is smaller.
- **What if `k` is given for many customers?** Run 1 search per `k`: O(q · n · log R). For very many `k`, sort the queries and walk once, or precompute more.
- **What if we want the k-th largest?** It is place `n · n - k + 1` of the same list.
- **What if the rows were sorted but the columns were not?** Then the staircase breaks. Count each row by its own binary search (or by the formula): O(n log n) per check, still fast.
- **What if the prices were real numbers, like `12.75` rupees?** Multiply by 100 and work in paise, so every price is an integer again. If that is impossible, binary search on a fixed number of steps (say 100) and stop when `hi - lo` is tiny; the answer is then only approximate, so the integer version is always the better choice when it exists.
- **Can you avoid the value range entirely?** Yes, with harder ideas that pick a pivot cell and count around it, but the value search is short, exact and easy to prove, which is why it is the interview answer.

**Revision card:** decision "are at least `k` cells `≤ x`?", monotone in `x`; first true on `[P[1][1], P[n][n]]`, the cheapest and costliest cells (negative is fine); staircase count with 1 pointer that only moves left, capped at `k`; 64-bit prices; O(n · log R).

**When you cannot list the values, count them: if "how many are `≤ x`?" is cheap and grows with `x`, the k-th smallest is the first `x` whose count reaches `k`, and a binary search on `x` finds it in log(range) checks.**
