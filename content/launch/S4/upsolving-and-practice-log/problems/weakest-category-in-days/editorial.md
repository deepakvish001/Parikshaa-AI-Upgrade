## Problem

**A mistake log has `n` entries in order, each with 1 of 6 categories (1 `misread`, 2 `edge-case`, 3 `overflow`, 4 `algorithm`, 5 `implementation`, 6 `time-limit`). Answer `q` questions: among the entries `l` to `r`, which category has the most entries (the smaller number on a tie), and how many?**

```
Input:
8 3
1 3 3 4 1 3 2 1
1 8
2 4
5 8

Output:
misread 3
overflow 2
misread 2
```

All 8 entries hold misread 3 times, edge-case once, overflow 3 times and algorithm once. Misread and overflow tie at 3, and misread has the smaller number, so it wins. Entries 2 to 4 are overflow, overflow, algorithm: overflow 2. Entries 5 to 8 are misread, overflow, edge-case, misread: misread 2.

## Understand The Problem

This chapter asks you to keep a mistake log with a category on every entry. The log is only useful if you read it back: "what keeps going wrong lately?" The coach in the story asks that question about different stretches of the log, for example "the last 2 weeks" or "the entries since the mock test". The answer tells the group what to practise next. If it is `overflow`, they spend the week on 64-bit types and limit tests. If it is `misread`, they practise reading statements slowly and writing down the output format first.

Let's not jump to code. First let's pin down every word of the question.

- **Entries, not days.** `l` and `r` are positions in the log. Entry 1 is the first mistake ever logged, entry `n` the latest.
- **Both ends count.** Entry `l` and entry `r` are part of the stretch.
- **The weakest category is the most frequent one in the stretch.** We compare the 6 counts inside `l..r`, and nothing outside it.
- **Ties go to the smaller number.** If misread and overflow both have 3, misread wins, because 1 comes before 3 in the table. This holds even when the other category appears earlier in the stretch. The order of the entries does not matter for ties; only the table does.
- **We print a name and a count.** The name must be spelled exactly as in the table, with the hyphen in `edge-case` and `time-limit`.

**Why a stretch and not the whole log?** Because habits change. A learner who logged 40 overflow mistakes in the first month and then learned to use 64-bit types may still have overflow as the top category of the whole log, even if the last 30 entries hold no overflow at all. Looking only at a recent stretch shows what is wrong now. That is also why the questions here are many: the coach tries the last week, the last month, the entries since a mock test, and compares.

Here is Sample 1 with its counts:

| entry | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| category | 1 | 3 | 3 | 4 | 1 | 3 | 2 | 1 |
| name | misread | overflow | overflow | algorithm | misread | overflow | edge-case | misread |

The shape of the solution, before we know it:

```
read n, q and a[1..n] -> prepare something in O(n) -> answer each (l, r) fast -> print q lines
```

### Questions about the input

- How many entries? **From 1 to 2 · 10^5.**
- How many questions? **From 1 to 5 · 10^4.**
- How many categories? **Exactly 6, given as the numbers 1 to 6.** This tiny number is the key to the whole problem.
- Is `l ≤ r` always? **Yes,** and both are between 1 and `n`. Entries are numbered from 1.
- Can a question repeat? **Yes.** Each copy gets its own line.

### Questions about the output

- How many lines? **1 per question.**
- Can the count be 0? **No.** The stretch has at least 1 entry, so some category has at least 1.
- How big can the count be? **At most `n = 2 · 10^5`,** when every entry has the same category. An `int` is plenty.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few questions by hand.

**Example 1:** Sample 1, `1 3 3 4 1 3 2 1`, questions `(1, 8)`, `(2, 4)`, `(5, 8)` → `misread 3`, `overflow 2`, `misread 2`.

**Why this example?** The first question is a tie between misread and overflow, so the tie rule decides it. The second is a stretch that does not start at entry 1, and inside it misread does not appear at all, although misread is the overall winner. The third ends at the last entry.

**Example 2:** Sample 2, `1 2 3 4 5 6`, questions `(1, 6)`, `(6, 6)`, `(3, 5)` → `misread 1`, `time-limit 1`, `overflow 1`.

**Why this example?** Every category appears once, so every question with more than 1 entry is a tie. The 6-way tie goes to misread, and the 3-way tie of entries 3 to 5 goes to overflow, the first of overflow, algorithm and implementation. The single-entry question checks the smallest stretch.

**Example 3:** Sample 3, `4 4 6 6 4`, questions `(1, 5)`, `(3, 4)`, `(2, 3)` → `algorithm 3`, `time-limit 2`, `algorithm 1`.

**Why this example?** Only 2 categories appear, and the higher numbers. The last question is a tie of algorithm and time-limit at 1 each, and it is easy to get wrong if the tie goes to the last category scanned.

Let's start from entry 1 and answer Example 1 by hand. For the question `(2, 4)` we look at entries 2, 3 and 4:

- Entry 2 is overflow: overflow 1.
- Entry 3 is overflow: overflow 2.
- Entry 4 is algorithm: algorithm 1.

The counts are misread 0, edge-case 0, overflow 2, algorithm 1, implementation 0, time-limit 0. The largest is 2, for overflow. For `(5, 8)`: misread 2, overflow 1, edge-case 1, so misread 2. For `(1, 8)`: misread 3, edge-case 1, overflow 3, algorithm 1. The largest is 3, shared by misread and overflow, so misread.

Observations:

- **Each answer is the largest of 6 counts.** Once we know how many entries of each category lie in `l..r`, the rest is a loop over 6 numbers.
- **Each count is a range count of 1 value.** "How many entries of category `k` lie in `l..r`" is the same as a range sum over an array that has 1 where the category is `k` and 0 elsewhere.
- **Range sums over a fixed array are a prefix sum job.** We met this in the prefix-sums chapter: build `P[i] = x[1] + ... + x[i]` once, and every range sum is `P[r] - P[l - 1]`.
- **So we need 6 prefix count arrays, 1 per category.** That is only `6 · (n + 1)` numbers, about `1.2 · 10^6` at the limits.
- **The tie rule is about the scan.** If we scan the categories from 1 to 6 and replace the best only on a strictly larger count, the first category to reach the maximum stays. That is exactly the smaller number.

**A wrong turn first.** A tempting shortcut: "1 prefix array is enough, of the category numbers". So `P[i] = a[1] + ... + a[i]`, and `P[r] - P[l - 1]` for the stretch. On Example 1, question `(2, 4)`, that gives `3 + 3 + 4 = 10`. **But this gives the wrong answer!** The number 10 says nothing about which category is most frequent: `4 + 6`, `3 + 3 + 4` and `1 + 1 + 4 + 4` all add up to 10. Category numbers are labels, not amounts. **Lesson: a prefix sum adds amounts. To count labels, build 1 prefix count per label.**

**A second wrong turn.** Someone builds the 6 prefix counts and answers with `pre[r]` alone, thinking "the counts up to entry `r`". On Example 1, question `(2, 4)`, the counts of entries 1 to 4 are misread 1, overflow 2, algorithm 1, so the answer is still overflow 2. It looks right. On question `(5, 8)` the counts of entries 1 to 8 are misread 3 and overflow 3, and the answer becomes `misread 3`. **But this gives the wrong answer!** Entries 5 to 8 hold misread only 2 times. **Lesson: a range of a prefix array is always 2 lookups, `pre[r] - pre[l - 1]`. If your formula never reads `l`, it cannot be about the stretch.** In the mistake log, this is a **misread**: the question was about entries `l` to `r`, not `1` to `r`.

### Brute force

The plain way follows the hand run: for each question, walk the entries `l` to `r`, count each category, and take the largest.

```
for each question (l, r):
    cnt[1..6] = 0
    for i = l .. r: cnt[a[i]] += 1
    best = 1
    for k = 2 .. 6: if cnt[k] > cnt[best]: best = k
    print name[best], cnt[best]
```

It is clearly correct: it counts exactly the entries `l` to `r`, and the strict `>` keeps the smaller category on a tie.

How slow is it? A question costs `r - l + 1` steps, up to `n`. With `n = 2 · 10^5` and `q = 5 · 10^4`, that is up to `10^10` steps. In our largest tests (2 · 10^5 entries and 3.4 · 10^4 questions that cover most of the log) it is about `6 · 10^9` steps, and the C++ version takes 3 to 7 seconds against a 1 second limit. It is a fine checker for small tests.

Where is the waste? 2 questions that overlap count the overlapping entries twice. A question over the whole log counts all `n` entries, and the next question over the whole log counts them all again. The counts of a stretch can be built from 2 counts that we can compute once.

### Optimal

**Step 1: the prefix counts.** Let `pre[i][k]` be the number of entries among `1..i` whose category is `k + 1`, for `k = 0..5`. Then `pre[0][k] = 0` for every `k`, and going from `i - 1` to `i` copies the 6 counts and adds 1 to the category of entry `i`:

```
pre[i] = pre[i - 1]
pre[i][a[i] - 1] += 1
```

**Step 2: each question.** The count of category `k + 1` in `l..r` is `pre[r][k] - pre[l - 1][k]`. Compute the 6 counts, then scan `k = 0..5`, keeping the first maximum:

```
best = 0
for k = 1 .. 5:
    if cnt[k] > cnt[best]: best = k
print names[best], cnt[best]
```

We use 0-based category indexes `k` inside the code, so `names[k]` is the name of category `k + 1`. The input stays 1-based, which is why we subtract 1 from `a[i]` once, when we build the table.

Let's walk Example 1. The rows of `pre` are:

| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| misread | 0 | 1 | 1 | 1 | 1 | 2 | 2 | 2 | 3 |
| edge-case | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 |
| overflow | 0 | 0 | 1 | 2 | 2 | 2 | 3 | 3 | 3 |
| algorithm | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 |
| implementation | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| time-limit | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

- `(1, 8)`: `pre[8] - pre[0]` = `3 1 3 1 0 0`. The scan sees 3 at misread first, and overflow's 3 is not larger, so `misread 3`.
- `(2, 4)`: `pre[4] - pre[1]` = `1-1, 0-0, 2-0, 1-0, 0, 0` = `0 0 2 1 0 0`, so `overflow 2`.
- `(5, 8)`: `pre[8] - pre[4]` = `3-1, 1-0, 3-2, 1-1, 0, 0` = `2 1 1 0 0 0`, so `misread 2`.

All 3 match the hand run. Look at the middle question: `pre[1]` holds the misread of entry 1, and subtracting it removes that entry from the stretch. That is exactly what `pre[r]` alone forgets.

And Example 3, `4 4 6 6 4`, question `(2, 3)`: entries 2 and 3 are algorithm and time-limit. The counts are `0 0 0 1 0 1`. The scan reaches algorithm (index 3) with 1, then time-limit (index 5) with 1, which is not larger, so `algorithm 1`. With `>=` the scan would replace algorithm by time-limit and print `time-limit 1`, which is wrong.

**Why is it correct?** For a fixed category, `pre[r][k]` counts its entries in `1..r` and `pre[l - 1][k]` counts them in `1..l - 1`. The entries `1..l - 1` are part of both, so they cancel, and exactly the entries `l..r` are left. We do this for each of the 6 categories, so we hold the true 6 counts of the stretch. The scan from `k = 0` with a strict `>` changes `best` only when a count beats every earlier count, so at the end `best` is the first index with the maximum, the smaller category number.

> **Note:** A prefix count array needs a row 0 of zeros. With `pre[0]` all zeros, a question with `l = 1` reads `pre[0]` and needs no `if`. Without it, `l = 1` reads `pre[-1]`, which is an out-of-bounds read in C++ and an exception in Java.

**C++.**

```cpp
vector<array<int, 6>> pre(n + 1);
pre[0].fill(0);
for (int i = 1; i <= n; i++) {
    pre[i] = pre[i - 1];
    pre[i][a[i] - 1]++;
}
// for each question (l, r):
int cnts[6];
for (int k = 0; k < 6; k++) cnts[k] = pre[r][k] - pre[l - 1][k];
int best = 0;
for (int k = 1; k < 6; k++)
    if (cnts[k] > cnts[best]) best = k;
```

`array<int, 6>` keeps the 6 counts of 1 row side by side in memory, and copying a row is a single assignment. A question reads only 2 rows, `pre[r]` and `pre[l - 1]`, so it touches 2 small blocks of memory.

**Java.**

```java
int[][] pre = new int[n + 1][6];
for (int i = 1; i <= n; i++) {
    System.arraycopy(pre[i - 1], 0, pre[i], 0, 6);
    pre[i][a[i] - 1]++;
}
// for each question (l, r):
int[] cnts = new int[6];
for (int k = 0; k < 6; k++) cnts[k] = pre[r][k] - pre[l - 1][k];
int best = 0;
for (int k = 1; k < 6; k++)
    if (cnts[k] > cnts[best]) best = k;
```

`new int[n + 1][6]` starts filled with zeros, so row 0 comes for free. `System.arraycopy` copies the 6 counts of the previous row. In the full code the category is read straight from the input, so the array `a` is not even stored.

**Row by entry or row by category?** We could also keep 6 arrays `pre[k][i]`, 1 per category. Both are correct. Our layout `pre[i][k]` puts the 6 counts a question needs next to each other, so each question reads 2 short rows. The other layout reads 12 values from 6 far-apart arrays. At these sizes both are fast; the habit of asking "what does 1 question read?" pays off on bigger data.

**Complexity boxes.** The brute force is O(n · q). Can we do better? Building the 6 prefix arrays is O(6 · n). Each question then costs 6 subtractions and a scan of 6, so O(6) per question. That is O(6 · (n + q)) in all, which is linear. We cannot do better, because we must read all `n + 2q` numbers.

## Writing The Solution

If the table of `pre` is clear, the code is short. Sanity checks first:

- Does `pre` have `n + 1` rows, with row 0 all zeros?
- Is each row a copy of the previous one plus 1 at the category of entry `i`?
- Does each question use `pre[r]` and `pre[l - 1]`, not `pre[l]` and not `pre[r]` alone?
- Is the category number turned into a 0-based index once, with `- 1`?
- Does the scan use a strict `>` and start from category 1?
- Are the names spelled exactly as in the table, with hyphens?
- Is the output built in 1 string and printed once?

**About the input size.** The largest tests have 2 · 10^5 entries and up to 5 · 10^4 questions, close to 900 KB of input and up to 750 KB of output. So C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`), and both build the whole output in 1 string before printing.

**What the tests cover.** The hidden tests have logs with only 2 categories (so ties happen all the time), logs that cycle `6 5 4 3 2 1` (so every stretch of 6 is a 6-way tie and the scan order is tested hard), stretches where entry `l` decides the answer (they catch `pre[l]`), stretches deep in the log whose winner differs from the winner of `1..r` (they catch `pre[r]` alone), a log with 1 category everywhere (count `2 · 10^5`), and wide questions large enough that the direct count runs out of time.

**Test it against the brute force.** A stress test fits this problem well: a small script makes random logs with `n` up to 8 and categories from only 2 or 3 values, plus a few random questions, runs the fast solution and the brute force, and stops at the first difference. Using only 2 or 3 categories on purpose makes ties common. For example, the log `2 1` with the question `(1, 2)` is a tie of edge-case and misread at 1 each. The right answer is `misread 1`. The `>=` scan prints `edge-case 1`, and `pre[r] - pre[l]` prints `misread 1` by luck, because it drops entry 1, which is edge-case. A stress loop finds both slips within a few dozen random tests, and the shrunk failing tests are as short as this one. That is why small tests with few categories are worth more here than large random ones.

**Reading your own output.** Before you submit, run Sample 2 and look at the names. A program that prints `1 1` instead of `misread 1` has the right counts and the wrong format, and the judge gives Wrong Answer for it just the same. Copy the 6 names from the statement into the code once, in table order, and index them with the same 0-based `k` as the counts. Then the name and the count can never come from 2 different categories.

[[code-tabs]]

The C++ and Java code match step by step: read `n`, `q`, build `pre` row by row while reading the categories, then answer each question with 6 subtractions and a scan. The C and JavaScript versions keep `pre` in 1 flat array of `6 · (n + 1)` numbers, where row `i` starts at index `6 · i`. That is the same memory layout as `vector<array<int, 6>>`, written by hand. The Python reference copies each row with `pre[i - 1][:]`; 2 · 10^5 copies of 6 numbers is fast enough there.

## Testing / Reflection

Let's run the code on Sample 1. We watch the row of 6 counts grow entry by entry, and then each question answered with 1 row subtraction and a scan.

[[visual:weakest-category-dry-run]]

The row of counts grows to `3 1 3 1 0 0` after entry 8. The questions subtract `pre[0]`, `pre[1]` and `pre[4]` and print `misread 3`, `overflow 2` and `misread 2`.

**Time complexity:** O(6 · n) to build the prefix counts and O(6) per question, so O(6 · (n + q)) in all, which is O(n + q). For `n = 2 · 10^5` and `q = 5 · 10^4` that is about `1.5 · 10^6` simple steps, against up to `10^10` for the brute force.

**Space complexity:** O(6 · n) for the prefix counts, about `1.2 · 10^6` integers, under 5 MB.

Interesting observations:

- **A small set of values makes a hard question easy.** "Most frequent value in a range" is hard in general: with up to `n` different values there is no simple O(1) answer, and contest solutions use heavier tools. With only 6 values, 6 prefix counts solve it at once. Always look at how many different values there can be.
- **Labels are counted, not added.** A prefix sum over category numbers is meaningless. A prefix count per category is the right object.
- **The tie rule lives in 1 character.** `>` against `>=` decides whether the first or the last of the tied categories wins. Write the tie rule from the statement into a comment next to that line.
- **Row 0 removes a special case.** `pre[0]` all zeros makes `l = 1` like every other question.

How we tested it:

- The brute force, counting each stretch directly, checked every small test.
- Logs with 2 categories and logs that cycle through all 6 catch the `>=` tie.
- Stretches where entry `l` changes the winner catch `pre[r] - pre[l]`.
- Stretches whose winner differs from the winner of `1..r` catch `pre[r]` alone.
- 2 · 10^5 entries with 3.4 · 10^4 to 5 · 10^4 wide questions catch the direct count.

Common mistakes, each filed under its mistake-log category:

- **Edge case:** comparing with `>=` in the scan, so a tie goes to the last tied category. The `wrong-last-on-tie` solution does this.
- **Edge case:** `pre[r] - pre[l]` instead of `pre[r] - pre[l - 1]`, which leaves out entry `l`. The `wrong-drops-entry-l` solution does this.
- **Misread:** answering with `pre[r]` alone, the counts of entries `1..r`. The `wrong-from-entry-1` solution does this.
- **Algorithm:** counting every stretch directly, O(n · q). The `wrong-count-each-range` solution does this and runs out of time.
- **Misread:** printing the category number instead of its name, or `edgecase` without the hyphen.

Use this problem on your own log. After a few contests, ask "what was my weakest category in the last 20 entries?" and pick your next practice problems for that category.

Related problems in this chapter: `mistake-category-counts` (the counts of all categories over the whole log, sorted), `reviews-due-queries` (range questions over review days, answered with binary search instead of prefix counts) and `upsolve-time-budget` (prefix sums of sorted upsolve times with a search per budget).

Interview follow-ups:

- **What if there are 26 categories, or 1000?** The method still works with 1 prefix array per category, costing O(K · (n + q)) time and O(K · n) memory for `K` categories. For `K = 1000` and `n = 2 · 10^5` that is `2 · 10^8` counts, too much memory; then process the questions offline in a clever order (Mo's algorithm), or keep, for each category, the sorted list of its positions and count with 2 binary searches.
- **What if entries can be changed between questions?** Prefix arrays go stale. Keep 1 Fenwick tree per category: a change is 2 updates, and a count is 2 prefix queries, each O(log n).
- **What if the coach wants the 2 weakest categories?** Compute the 6 counts as before and sort the 6 (count, category) pairs by count descending, then category ascending. It is still O(1) per question.
- **What if the question is "the least frequent category that appears at least once"?** Same 6 counts, but skip zeros and keep the smallest count, with the same tie rule.
- **What if the log is a stream and every question is "the last `w` entries"?** Then `l = r - w + 1` for the current `r`, and a sliding window with 6 counters answers each question in O(1) without storing `pre` at all.

**Revision card:** 6 prefix count arrays with row 0 all zeros; per question `cnt_k = pre[r][k] - pre[l - 1][k]`; scan `k = 1..6` with a strict `>` so ties keep the smaller; O(6 · (n + q)).

**When values come from a small fixed set, give each value its own prefix count, and every range question becomes a handful of subtractions.**
