## Problem

**Given an `n` by `m` grid of profits `a[i][j]` (negative numbers allowed) and a target `k`, count the blocks, rows `r1..r2` and sections `c1..c2`, whose total is exactly `k`.**

```
Input:
2 3 2
1 -1 2
0 3 -2

Output:
4
```

The 4 blocks with total 2 are: row 1, sections 1 to 3 (`1 - 1 + 2 = 2`); row 1, section 3 alone (`2`); rows 1 to 2, section 2 (`-1 + 3 = 2`); and rows 1 to 2, sections 2 to 3 (`-1 + 2 + 3 - 2 = 2`).

## Understand The Problem

Let's not jump to code. This is the 2D cousin of a problem we know: "count the stretches of an array whose total is `k`". The plan will be to bring the 2D problem down to that 1D problem many times. But first let's be sure what a block is and how big things get.

**A block** is chosen by 4 numbers: a top row `r1`, a bottom row `r2 ≥ r1`, a left section `c1` and a right section `c2 ≥ c1`. It has at least 1 plot. A block of 1 row (`r1 = r2`) is allowed, and so is a block of 1 section, and so is the single plot. Two blocks are different if any of the 4 numbers differs.

**The total** of a block is the plain sum of its plots. Because a plot can be negative (a loss), adding a plot can make a total smaller. Keep this in mind: it rules out every trick that needs totals to grow.

The shape of the solution, before we know it:

```
read n, m, k and the grid -> reduce to many 1D counting problems -> print 1 count
```

> **Note:** In an interview, ask which side of the grid is small. Here the rows are at most 30 and the sections at most 5000. A good grid algorithm often costs "small side squared times large side", and it matters a lot which side you square.

### Questions about the input

- How many rows? **From 1 to 30.** A small number.
- How many sections? **From 1 to 5000.** A large number.
- How big is a profit? **From -10^5 to 10^5.** It can be 0 and it can be negative.
- How big is `k`? **From -1.5 · 10^10 to 1.5 · 10^10.** It can be 0 or negative, and it does not fit in an `int`.
- Is the grid sorted in any way? **No.** Profits come in any order.

### Questions about the output

- What is printed? **1 integer, the number of blocks with total `k`.**
- Can it be 0? **Yes.**
- How big can a total get? The whole map has `30 · 5000 = 1.5 · 10^5` plots of up to `10^5`, so a total can reach `1.5 · 10^10` in size. **That is past 2^31 − 1, so totals need 64 bits.**
- How big can the count get? The number of blocks is (choices of rows) times (choices of sections): `30 · 31 / 2 = 465` and `5000 · 5001 / 2 = 12502500`, so `465 · 12502500 = 5813662500`. If every profit is 0 and `k = 0`, every block matches. **That is about 5.8 · 10^9, so the count needs 64 bits too.**

Both the totals and the count need `long long` in C++ and `long` in Java. A single plot fits in an `int`, which is exactly the trap: the values look small, the sums are not.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at a few small maps by hand.

**Example 1:** Sample 1, the map `1 -1 2` over `0 3 -2`, `k = 2` → `4`.

**Why this example?** It has a 1-row block, a single plot, 2-row blocks, a block that starts at section 1 and blocks with negative plots inside. It has only 18 blocks, so we can check all of them.

**Example 2:** the map `0 0` over `0 0`, `k = 0` → `9`.

**Why this example?** Every block matches. It shows how fast the count grows: a 2 by 2 map already has `3 · 3 = 9` blocks. It also shows that each block is counted by its 4 numbers, not by its total.

**Example 3:** the map `-1 -2` over `2 -1`, `k = -3` → `2`.

**Why this example?** The target is negative. Row 1 (`-1 - 2`) and section 2 (`-2 - 1`) both give -3. Nothing in the method may assume `k > 0`.

**Example 4:** the 1-row map `1 2 0 3 -3`, `k = 3` → `5`.

**Why this example?** With 1 row, the problem is exactly "count the stretches of an array with total `k`". The matching stretches are `1 2`, `1 2 0`, `0 3`, `3` and the whole row; let's count them carefully below. This is the 1D problem we will reuse.

Let's start with Example 4 and count by hand, the slow way. Fix the left end and extend to the right:

- From section 1: `1`, `3` ✓, `3` ✓, `6`, `3` ✓. 3 matches.
- From section 2: `2`, `2`, `5`, `2`. No match.
- From section 3: `0`, `3` ✓, `0`. 1 match.
- From section 4: `3` ✓, `0`. 1 match.
- From section 5: `-3`. No match.

Total `3 + 0 + 1 + 1 + 0 = 5`. The 0 at section 3 doubles the match `1 2`, and the -3 at the end makes `1 2 0 3 -3` total 3 again, so a match can come back after the total passed `k`.

Now Example 1. A block is a choice of rows plus a stretch of sections. There are 3 choices of rows: row 1, row 2, rows 1 to 2. For each, add up each section over the chosen rows; call it `col`:

| rows | col for sections 1, 2, 3 | stretches of col with total 2 |
|---|---|---|
| 1 to 1 | `1 -1 2` | `1 -1 2`, `2` |
| 1 to 2 | `1 2 0` | `2`, `2 0` |
| 2 to 2 | `0 3 -2` | none |

`2 + 2 + 0 = 4`. ✓ Look at the middle row: the 2-row blocks of sections 2 and 2 to 3 became the stretches `2` and `2 0` of the array `col = 1 2 0`.

Observations:

- **A block = a row range + a section range.** Once the row range is fixed, the block's total is the sum of `col` over the section range.
- **So each row range is a 1D problem.** Count the stretches of `col` with total `k`. That is the problem of this chapter's lesson, and with negative numbers its tool is a prefix total and a hash map.
- **There are few row ranges.** At most `30 · 31 / 2 = 465`. Solving 465 1D problems of size 5000 is cheap.
- **`col` can be built 1 row at a time.** For a fixed top row, moving the bottom row down by 1 just adds that row to `col`.

**A wrong turn first.** The earlier chapters taught a sliding window for "stretch with total `k`": grow the right end while the total is below `k`, shrink the left end while it is above. Let's try it on the row `1 2 0 3 -3` with `k = 3`. Window `1`: below 3, grow. `1 2` = 3 ✓. Grow: `1 2 0` = 3 ✓. Grow: `1 2 0 3` = 6, above 3, shrink: `2 0 3` = 5, shrink: `0 3` = 3 ✓, grow: `0 3 -3` = 0... The window has already passed `1 2 0 3 -3` (total 3) and `3` alone (total 3), and it will never come back to them. It finds 3 of the 5. **But this gives the wrong answer!** With a negative number, adding a plot can lower the total, so "too big, shrink" throws away windows that a later negative number would have fixed. **Lesson: a sliding window needs totals that only grow as the window grows, which means no negative numbers. With negatives, use prefix totals and a hash map.**

### Brute force

The plain way tries every block. With a 2D prefix table `P[i][j]` (the total of rows 1 to `i` and sections 1 to `j`), each block's total takes 4 lookups:

```
for r1 = 1 .. n:
  for r2 = r1 .. n:
    for c1 = 1 .. m:
      for c2 = c1 .. m:
        total = P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1]
        if total == k: ans = ans + 1
```

It is clearly correct: it visits every block once, and the 2D prefix formula gives its exact total. Without the prefix table it would be even slower, since adding up a block plot by plot costs up to `n · m` steps per block.

How slow is it? The number of blocks is `465 · 12502500`, about `5.8 · 10^9`. Even with 4 lookups per block that is billions of steps; our C++ version takes more than 4 seconds on the largest tests against a 1 second limit. Our Python brute force, which adds up the columns of each row range and then tries every section range, is a fine checker for small maps, and that is how we use it.

Where is the waste? For a fixed row range, the brute force tries all `m(m + 1) / 2` section ranges one by one. But "how many section ranges have total `k`" is a counting question, and counting questions about stretches of an array can be answered in 1 pass with a hash map. That replaces the 2 inner loops with 1.

### Optimal

**Step 1: the 1D tool.** For an array `col[1..m]`, let `pre[0] = 0` and `pre[j] = col[1] + ... + col[j]`. The stretch `c1..c2` has total `pre[c2] - pre[c1 - 1]`. That equals `k` exactly when

```
pre[c1 - 1] = pre[c2] - k
```

So walk `c2` from 1 to `m` with a running `pre`, and keep a map `seen` from a prefix total to how many times it appeared among `pre[0..c2 - 1]`. At each section: update `pre`, add `seen[pre - k]` to the answer, then add 1 to `seen[pre]`. The map starts as `{0: 1}` for `pre[0]`, the empty prefix, which lets a stretch start at section 1.

Let's run it on Example 4, `col = 1 2 0 3 -3`, `k = 3`:

| section | col | pre | need = pre - 3 | seen[need] | ans |
|---|---|---|---|---|---|
| start | - | 0 | - | - | 0 |
| 1 | 1 | 1 | -2 | 0 | 0 |
| 2 | 2 | 3 | 0 | 1 | 1 |
| 3 | 0 | 3 | 0 | 1 | 2 |
| 4 | 3 | 6 | 3 | 2 | 4 |
| 5 | -3 | 3 | 0 | 1 | 5 |

5, the same as the hand count. At section 4 the 2 copies of prefix 3 (after sections 2 and 3) give the stretches `0 3` and `3`. At section 5 the copy of 0 is the empty prefix, and the stretch is the whole row.

**Step 2: fix the rows.** For every top row `top` and every bottom row `bot ≥ top`, build `col[c]` = the total of section `c` over rows `top..bot`, and run the 1D tool on `col`. Every block is counted exactly once: in the run for its own row range, at its own right section.

**Step 3: build `col` cheaply.** For a fixed `top`, start with `col` all 0. Then for `bot = top, top + 1, ..., n`, add row `bot` to `col` (`m` additions) and run the 1D tool (`m` steps). The first run, `bot = top`, is the 1-row blocks; it must not be skipped.

Let's walk Example 1 with `k = 2`, `top = row 1`:

- `bot = row 1`: `col = 1 -1 2`. Prefixes `1, 0, 2`. At section 1 we need `-1`: none. At section 2 we need `-2`: none. At section 3, `pre = 2`, we need `0`: `seen[0] = 2` (the empty prefix and the prefix after section 2). That gives sections 1 to 3 and section 3 alone. Count 2.
- `bot = row 2`: add row 2, `col = 1 2 0`. Prefixes `1, 3, 3`. At section 2, `pre = 3`, we need `1`: found once (after section 1), the stretch is section 2. At section 3, `pre = 3`, we need `1`: found once again, the stretch is sections 2 to 3. Count 4.

Then `top = row 2`, `bot = row 2`: `col = 0 3 -2`, prefixes `0, 3, 1`. We need `-2`, `1` and `-1` in turn, and none of them is an earlier prefix. Count stays 4. ✓

> **Note:** Restart the map for every pair `(top, bot)`. The prefixes of one row range have nothing to do with the prefixes of another; leaving old entries in the map mixes them and counts "blocks" whose top and bottom differ between their left and right edges.

**Which side to square.** The cost is `(row pairs) · m = n(n + 1) / 2 · m`. With `n = 30` and `m = 5000` that is `465 · 5000 ≈ 2.3 · 10^6` map steps. If we had fixed pairs of sections instead and walked down the rows, it would be `12502500 · 30 ≈ 3.75 · 10^8`: 160 times more. In a problem where either side can be the small one, swap the roles (or transpose the grid) so that you always square the smaller side.

**A picture that helps.** Hold a strip of the map between 2 rulers, one along row `top` and one along row `bot`. Press the strip flat from top to bottom, so that each section becomes 1 number: that is `col`. Every block whose top and bottom edges sit on the 2 rulers is now a stretch of this flat strip. Moving the bottom ruler down by 1 row just presses 1 more row into the strip, which is why `col` grows by adding 1 row and never has to be rebuilt.

**Where did the 2D prefix table go?** The brute force needed it to get a block's total in `O(1)`. The optimal solution does not, because it never asks for the total of a given block. It walks the sections of 1 row range in order, and the running `pre` is the total of the block from section 1 to the current section; `col` itself is a column prefix total over rows `top..bot`. In a way the 2D prefix idea is still there, split into 2 running sums: 1 down the rows (inside `col`) and 1 across the sections (inside `pre`). Keeping them running instead of stored is what lets the map replace the 2 inner loops.

**A second wrong turn.** Someone reads "fix a pair of rows" and writes `for bot = top + 1 .. n`, because a pair should be 2 different rows. On Example 1 that skips the runs for row 1 alone and row 2 alone, and prints 2. **But this gives the wrong answer!** The blocks "row 1, sections 1 to 3" and "row 1, section 3" are lost. **Lesson: a range of rows includes the range of 1 row. When you loop over `l ≤ r`, start `r` at `l`, not `l + 1`.**

**C++.**

```cpp
vector<long long> col(m);
unordered_map<long long, long long> seen;
for (int top = 0; top < n; top++) {
    fill(col.begin(), col.end(), 0);
    for (int bot = top; bot < n; bot++) {          // bot = top: 1-row blocks
        for (int c = 0; c < m; c++) col[c] += g[bot][c];
        seen.clear();
        seen[0] = 1;                               // the empty prefix
        long long pre = 0;
        for (int c = 0; c < m; c++) {
            pre += col[c];
            auto it = seen.find(pre - k);
            if (it != seen.end()) ans += it->second;
            seen[pre]++;                           // store after the lookup
        }
    }
}
```

`col`, `pre`, `k` and `ans` are all `long long`. The lookup uses `find`, so that missing keys are not inserted. `seen.reserve(2 * m + 2)` once, before the loops, keeps `clear` cheap and avoids rehashing.

**Java.**

```java
long[] col = new long[m];
HashMap<Long, Integer> seen = new HashMap<>();
for (int top = 0; top < n; top++) {
    Arrays.fill(col, 0);
    for (int bot = top; bot < n; bot++) {          // bot = top: 1-row blocks
        for (int c = 0; c < m; c++) col[c] += g[bot][c];
        seen.clear();
        seen.put(0L, 1);                           // the empty prefix
        long pre = 0;
        for (int c = 0; c < m; c++) {
            pre += col[c];
            ans += seen.getOrDefault(pre - k, 0);
            seen.merge(pre, 1, Integer::sum);      // store after the lookup
        }
    }
}
```

The map's counts fit in an `int` (at most `m + 1` per row range), but the keys are `Long` and `ans` is `long`. A `HashMap<Long, Integer>` boxes every key; 2.3 · 10^6 operations are fine for Java at these limits, which is part of why the sections stop at 5000.

**Why is it correct?** Take any block `(r1, r2, c1, c2)`. In the run with `top = r1`, `bot = r2`, the array `col` holds each section's total over exactly those rows, so the block's total is `pre[c2] - pre[c1 - 1]`. When the loop is at `c2`, the map holds `pre[0..c2 - 1]`, including `pre[c1 - 1]`, and the lookup counts it if and only if the total is `k`. Each block appears in exactly 1 run and at exactly 1 section, so it is counted exactly once.

**Complexity boxes.** The brute force is `O(n^2 · m^2)`. What could be better? `O(n^2 · m log m)` would come from sorting the prefixes of each row range and binary searching, which works and is what you would do without a hash map. `O(n^2 · m)` is 1 pass per row range with `O(1)` map work per section, which is what we have. Doing better than `O(n^2 · m)` would need to avoid looking at each row range separately, and in general that is not known to be possible for exact totals with negative numbers.

## Writing The Solution

If the table for Example 1 is clear, the code is 3 nested loops. Sanity checks first:

- Does `bot` start at `top`, so that 1-row blocks are counted?
- Is `col` reset to 0 when `top` changes, and only added to when `bot` moves?
- Is the map cleared and set to `{0: 1}` for every pair `(top, bot)`?
- Is the lookup `pre - k` (not `k - pre`), and does it come before storing `pre`?
- Are `col`, `pre`, `k` and `ans` 64-bit?
- Is the smaller side the one that is squared? Here rows are at most 30, so yes.
- Is the input read fast? Up to 1.5 · 10^5 numbers.

**Memory.** We keep the grid (`1.5 · 10^5` numbers), 1 array `col` of size `m`, and 1 map of at most `m + 1` keys. That is a few megabytes. We never build a 2D prefix table of the whole map, and we do not need one.

**Test it against the brute force.** Make random maps with up to 10 rows and 60 sections, profits in -2 to 2 so that many blocks match, and compare with the brute force. Such a loop catches a missing `{0: 1}` at once (any block that starts at section 1), and `bot = top + 1` at once (any 1-row block). It will not catch `int` totals; for that we have tests where every profit is `10^5` or `-10^5`, whose running totals reach `6 · 10^9` in size.

[[code-tabs]]

The C++ and Java code match step by step: read the grid, then the loops over `top` and `bot`, then 1 pass over the sections with the map. Python uses `list(map(add, col, g[bot]))` to add a row to `col` quickly, and a `dict` for the map. C has no hash map, so the C version has a small table of its own: 16384 slots with linear probing, and a stamp per slot so that "clear the map" costs nothing. JavaScript keeps totals as `Number`, exact here because every total stays far below 2^53.

## Testing / Reflection

Let's run the code on Sample 1. Watch the column totals for each row range, the running prefix, and the count grow.

[[visual:rectangles-dry-run]]

For row 1 alone the lookups find 2 blocks, for rows 1 to 2 they find 2 more, and for row 2 alone none: the program prints 4.

**Time complexity:** `O(n^2 · m)`: `n(n + 1) / 2` row ranges, and for each, `m` additions to `col` and `m` map steps. At the limits that is about `2.3 · 10^6` map steps, against about `5.8 · 10^9` blocks for the brute force.

**Space complexity:** `O(n · m)` for the grid we read, plus `O(m)` for `col` and the map.

Interesting observations:

- **Fixing 2 rows turns a 2D problem into a 1D one.** The same move solves "largest sum rectangle" (with Kadane on `col`) and "count rectangles with total `k`" (with a prefix map on `col`).
- **Square the small side.** `n^2 · m` and `m^2 · n` are very different when `n = 30` and `m = 5000`.
- **The 1D tool is unchanged.** Prefix total, map started as `{0: 1}`, look up `pre - k`, then store. Only the array it runs on is new.
- **Negative numbers decide the tool.** They break the sliding window, and the prefix map does not care about signs.
- **Small values, large sums.** Every plot fits in an `int`; totals and the count do not.

How we tested it:

- The brute force checked every small map.
- Samples and random tests that aim `k` at a block starting at section 1 catch a map without `{0: 1}`.
- Almost every test has a matching 1-row block, which catches `bot = top + 1`.
- Maps with every profit `10^5` or `-10^5` and 2000 sections push the running totals to `6 · 10^9` in size, which catches `int` totals.
- An all-zero map of 30 by 5000 with `k = 0` has `5813662500` matches, which catches an `int` count.
- 30 rows and 5000 sections catch the `O(n^2 · m^2)` check of every block.
- Maps of 1 row and of 1 section check that the loops work when a side is 1.

Common mistakes:

- Starting `bot` at `top + 1`.
- Forgetting `{0: 1}`, or not clearing the map between row ranges.
- Keeping `col` or `pre` in `int` because each plot fits.
- Squaring the large side: fixing pairs of sections when the rows are few.
- Looking up `k - pre` instead of `pre - k`.

Related problems in this chapter: `stretches-divisible-by-k` (the 1D count, with `pre mod k` as the key), `longest-target-stretch-signed` (the 1D prefix map for the longest stretch instead of the count) and `xor-target-stretches` (the same counting with XOR instead of sums).

Interview follow-ups:

- **What if both sides can be up to 300?** Then `n^2 · m ≈ 1.35 · 10^7` map steps: still fine in C++ and Java. Always square the smaller side.
- **What if we want the largest block total instead of a count?** Fix 2 rows the same way and run Kadane's algorithm on `col` instead of the prefix map.
- **What if we want blocks with total at most `k`?** For each row range we need, for each `pre`, the number of earlier prefixes `≥ pre - k`. A sorted structure (a Fenwick tree over compressed prefixes, or merge sort counting) gives `O(n^2 · m log m)`.
- **What if all profits are non-negative?** Then for a fixed row range the totals grow with the window, and a 2-pointer sliding window counts the stretches with total `k` without a map.
- **What if the grid has only 1 row?** Then it is exactly the 1D problem, and the algorithm runs 1 row range.

**Revision card:** fix rows `top ≤ bot` (starting `bot` at `top`); `col[c] +=` row `bot`; count stretches of `col` with total `k` using a prefix map `{0: 1}`, `pre - k`, look up then store; square the smaller side; 64-bit totals and count; `O(n^2 · m)`.

**When a 2D question asks about sub-rectangles, fix 2 rows, squash the columns into 1 array, and reuse the 1D tool that already works.**
