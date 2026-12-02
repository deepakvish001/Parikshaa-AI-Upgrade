## Problem

**A log has `g` lines `(v, c)`: the reading `v` came up `c` times, `N` readings in all. Throw away exactly `k` readings so that the largest kept reading minus the smallest kept reading is as small as possible, and print that spread.**

```
Input:
5 3
12 2
3 1
10 3
11 1
40 2

Output:
2
```

The 9 readings in sorted order are `3, 10, 10, 10, 11, 12, 12, 40, 40`, and `9 - 3 = 6` are kept. Keeping the 6 neighbours from 10 to 12 gives the spread `12 - 10 = 2`: Meena throws away the 3 and both 40s.

## Understand The Problem

This is a timed checkpoint problem: the statement talks about milk cans and a compact log, and does not name a technique. Let's first be exact about the task.

- The log does not list readings one by one. A line `10 3` stands for **3 readings of 10**. So the input has `g` lines but `N = c[1] + ... + c[g]` readings, and `N` can be huge: up to `2 · 10^5 · 10^9 = 2 · 10^14`.
- The same reading can appear on several lines, in any order. `4 6` and `4 4` together mean 10 readings of 4.
- Exactly `k` readings are thrown away, so exactly `m = N - k` are kept. Since `k ≤ N - 1`, `m ≥ 1`.
- The **spread** is max minus min of the kept readings. We want it as small as possible. We print only the spread, not which readings are kept.

Here is Sample 1 as a table, after sorting the lines by reading:

| line (sorted) | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| reading `v` | 3 | 10 | 11 | 12 | 40 |
| count `c` | 1 | 3 | 1 | 2 | 2 |
| readings so far | 1 | 4 | 5 | 7 | 9 |

We keep `m = 9 - 3 = 6`. From line 1 (reading 10) to line 3 (reading 12) there are `3 + 1 + 2 = 6` readings, and the spread is `12 - 10 = 2`.

> **Note:** The counts change the problem from "keep `m` of `n` numbers" to "keep `m` of `N` numbers, where `N` may be `2 · 10^14`". You cannot write the readings out. Every step must work on lines and their counts.

The shape of the solution, before we know it:

```
read g, k and the lines -> sort the lines by reading -> find the best block of m kept readings -> print its spread
```

**A picture that helps.** Draw a number line and, above each reading, a stack of `c` boxes. Keeping `m` readings means choosing `m` boxes, and the spread is the distance between the leftmost and the rightmost chosen stack. Any gap you leave inside the chosen range only wastes width, so the chosen boxes fill a stretch of stacks from left to right, maybe using only part of the last stack. Sliding that stretch to the right, its left edge jumps from stack to stack, and its right edge follows, never moving back.

### Questions about the input

- How many lines? **From 1 to `2 · 10^5`.**
- How big is a reading? **From `-10^9` to `10^9`.** It can be negative or 0.
- How big is a count? **From 1 to `10^9`.** A count is never 0.
- How big is `k`? **From 0 to `N - 1`.** It can be far above `2^31 - 1`, so it needs 64 bits, and so do `N` and every running total of counts.
- Are the lines sorted? **No.** And equal readings can sit on different lines.

### Questions about the output

- What is printed? **1 integer, the smallest spread.**
- Can it be 0? **Yes:** whenever `m` readings with the same value exist, for example when only 1 reading is kept.
- How large? At most `10^9 - (-10^9) = 2 · 10^9`. That fits in an `int` (up to `2,147,483,647`), but only just. The counts are what really need 64 bits.

## Coming Up With The Solution

The chapter is a review of hashing, sorting, binary search and greedy. Let's read the clues in the statement.

- **"largest kept reading minus the smallest"** → the spread depends only on the 2 extremes. Problems about max minus min almost always get easier after **sorting**: then the extremes of a block are its first and last element.
- **"throw away exactly `k`"**, **"as small as possible"** → we choose which `N - k` to keep. After sorting, we will show the kept readings are a **block of neighbours**, a window.
- **"reading `v` came up `c` times"**, **"`N` up to `2 · 10^14`"** → a window is measured in readings, not lines. Running totals of the counts, a **prefix sum**, tell how many readings any range of lines holds.
- **"the first line where the window holds enough"** → a "first true" question over a growing prefix sum: a **binary search**, or, because the answer only moves forward, **2 pointers**.

Let's check these ideas by hand on some examples.

**Example 1:** Sample 1, lines `12 2`, `3 1`, `10 3`, `11 1`, `40 2`, `k = 3` → `2`.

**Why this example?** The best block is in the middle: it throws away readings from both ends (1 from the left, 2 from the right). The lines are unsorted, and the count of 10 is 3, so treating lines as single readings gives a different answer.

**Example 2:** Sample 2, lines `-5 2`, `7 1`, `0 4`, `k = 0` → `12`.

**Why this example?** Nothing is thrown away, so the answer is plain max minus min. A negative reading checks that `7 - (-5) = 12` is computed as a difference, not as a distance from 0.

**Example 3:** Sample 3, lines `4 6`, `1 1`, `4 4`, `9 1`, `k = 2` → `0`.

**Why this example?** The reading 4 is on 2 lines with 10 readings in all, exactly `m`. After sorting, the 2 lines of 4 stand next to each other, and the block of 10 readings has spread 0. A solution that looks only at single lines never finds a line with 10 readings.

**Example 4:** lines `3 1`, `4 1`, `9 1`, `18 1`, `19 1`, `k = 2` → `6`.

**Why this example?** It is a trap for a natural greedy (below). The best is to keep `3, 4, 9`, throwing away both readings on the right.

Let's solve Example 1 by hand, starting from the smallest reading. Sorted: `3 (1), 10 (3), 11 (1), 12 (2), 40 (2)`, and we keep `m = 6`.

- Start at 3. Take readings in order: 3 (1 so far), 10, 10, 10 (4), 11 (5), 12 (6). We have 6 readings when we reach 12. Spread `12 - 3 = 9`.
- Start at 10. Take 10, 10, 10 (3), 11 (4), 12, 12 (6). We reach 6 at 12. Spread `12 - 10 = 2`.
- Start at 11. Take 11 (1), 12, 12 (3), 40, 40 (5). Only 5 readings are left from 11 on. No block of 6 starts here, and none can start later either.

The best is 2. Observations from the hand run:

- **We only ever took readings next to each other in sorted order.** Is that always enough? Yes. Suppose a choice keeps readings `x ≤ y ≤ z` with `x` the smallest kept and `z` the largest kept, but throws away a reading `w` with `x < w < z`. Swap: keep `w`, throw away `x` (or any kept reading at an end). The count stays `m`, and the new max is still at most `z` and the new min at least `x`, so the spread does not grow. Repeating this, some best choice is a block of sorted neighbours. **So the answer is the smallest spread over all blocks of `m` neighbours.**
- **For a fixed start, take the whole start line.** If the block starts at a reading `v[i]`, taking all `c[i]` copies of it costs nothing (they all equal `v[i]`) and lets the block end as early as possible.
- **The end of the block only moves right as the start moves right.** From 3 the block ended at 12; from 10 it also ended at 12; it never ends earlier for a later start, because the later start has fewer readings behind it.
- **Once a start has fewer than `m` readings to its right, so do all later starts.** We can stop there.

**A wrong turn first.** A natural greedy: throw away readings from the ends one at a time, always from the end whose extreme reading is farther from its neighbour, since that end "sticks out" more. On Example 4: the left gap is `4 - 3 = 1` and the right gap is `19 - 18 = 1`, a tie, so it throws away 3. Now the left gap is `9 - 4 = 5` and the right gap is 1, so it throws away 4. It keeps `9, 18, 19`, spread 10. **But this gives the wrong answer!** The answer is 6, keeping `3, 4, 9`. Looking at 1 gap at a time cannot see that 2 small steps on the right (`19 → 18 → 9`) remove more than 2 small steps on the left. **Lesson: when a choice has a simple shape (here, a window), try every window instead of guessing with a local rule.**

**What "lines are readings" prints.** A quick version reads the log as 5 readings `12, 3, 10, 11, 40`, throws away `k = 3` of them, and keeps the best 2 neighbours after sorting: `10, 11`, spread 1. **But this gives the wrong answer!** The answer is 2. Keeping "10 and 11" means keeping 4 readings, not 6: the 3 copies of 10 and the 1 copy of 11. The counts are part of the data, not a comment. **Lesson: before you choose a method, say in 1 sentence what 1 unit of the input is. Here it is 1 reading, not 1 line.**

**A second wrong turn.** "The log is just a short way of writing a list, so expand it." For Sample 1 that is 9 readings, easy. But the counts go up to `10^9`, and `N` up to `2 · 10^14`. Writing out `2 · 10^14` numbers needs more memory than any computer has. **Lesson: when the input is compressed, keep it compressed. Work with lines and counts, and use prefix sums to count readings in a range of lines.**

### Brute force

The plain way follows the hand run: sort the lines, then for every start line walk forward until the block holds `m` readings, and look at the block.

```
sort lines by reading
best = infinity
for i = 0 .. g - 1:
    got = 0, j = i
    while j < g and got < m:
        got += c[j], j += 1
    if got < m: continue
    lo = min of v[i .. j - 1], hi = max of v[i .. j - 1]
    best = min(best, hi - lo)
print best
```

It is correct by the observations above: every block of neighbours that starts with a whole line is tried, and each block's spread is measured. It even scans each block for its max and min, as a first version often does, although after sorting they are just `v[i]` and `v[j - 1]`. With 64-bit `got` it has no overflow.

How slow is it? For each start it may walk almost to the end. When few readings are thrown away (`k` small, so `m` close to `N`), every start walks to the end and then scans the block again: about `g^2` steps, `4 · 10^10` for `g = 2 · 10^5`. Our C++ version takes more than 10 seconds on such tests, against a 1 second limit. It is a fine checker for small tests.

Where is the waste? 2 kinds. Each block's readings are counted again from scratch, although neighbouring blocks share almost everything. And each block's end is searched for from its start, although it can only be at or after the previous block's end.

### Optimal

Fix both wastes.

**Step 1: sort and build prefix counts.** Sort the lines by reading. Let `pre[0] = 0` and `pre[t + 1] = pre[t] + c[t]`. Then lines `i..j` hold `pre[j + 1] - pre[i]` readings, in O(1).

**Step 2: for each start `i`, find the end `j`.** The end is the **first** line `j ≥ i` with `pre[j + 1] - pre[i] ≥ m`. The spread of that block is `v[j] - v[i]`.

**Step 3: move `j` forward only.** As `i` grows, `pre[i]` grows, so the first good `j` can only stay or move right. Keep `j` from the previous start and push it forward while the block is too small. Over all starts, `j` moves at most `g` times. If `j` runs past the last line, stop: no later start can work.

Let's walk Example 1 with `pre = 0, 1, 4, 5, 7, 9` and `m = 6`:

| i | v[i] | j moves to | readings in lines i..j | spread | best |
|---|---|---|---|---|---|
| 0 | 3 | 3 | 7 - 0 = 7 | 12 - 3 = 9 | 9 |
| 1 | 10 | 3 (stays) | 7 - 1 = 6 | 12 - 10 = 2 | 2 |
| 2 | 11 | past the end | 9 - 4 = 5 < 6 | stop | 2 |

The answer is 2. Notice that from `i = 0` the block holds 7 readings, 1 more than needed. That is fine: a block that starts with all of line `i` and ends somewhere inside line `j` has the same spread `v[j] - v[i]`, and we may keep only part of line `j`.

Example 3, sorted `1 (1), 4 (6), 4 (4), 9 (1)`, `pre = 0, 1, 7, 11, 12`, `m = 10`. From `i = 0`: the block must reach `pre[j + 1] ≥ 10`, so `j = 2` (reading 4), spread `4 - 1 = 3`. From `i = 1`: `pre[j + 1] - 1 ≥ 10` gives `j = 2`, spread `4 - 4 = 0`. From `i = 2`: `12 - 7 = 5 < 10`, stop. The answer is 0. The 2 lines of 4 were counted together because sorting put them side by side; no hashing or merging of equal readings was needed.

**The same step with a binary search.** Instead of moving `j`, we can search for it. `pre[j + 1] - pre[i] ≥ m` is false for small `j` and true from some point on, because `pre` only grows. So the end is a "first true", and the closed template finds it:

```
lo = i, hi = g - 1, j = -1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if pre[mid + 1] - pre[i] >= m: j = mid, hi = mid - 1
    else: lo = mid + 1
```

If `j` stays `-1`, no block starts at `i`. This costs O(log g) per start, O(g log g) in all, the same as the sort. Our C solution uses it. The 2-pointer version is shorter and does no extra work after the sort.

**C++.**

```cpp
sort(groups.begin(), groups.end());
for (int t = 0; t < g; t++) {
    v[t] = groups[t].first;
    pre[t + 1] = pre[t] + groups[t].second;
}
long long m = pre[g] - k, best = LLONG_MAX;
int j = 0;
for (int i = 0; i < g; i++) {
    if (j < i) j = i;
    while (j < g && pre[j + 1] - pre[i] < m) j++;
    if (j == g) break;
    best = min(best, v[j] - v[i]);
}
```

`groups` is a `vector<pair<long long, long long>>`, so `sort` orders by reading first. `pre`, `m`, `k` and `best` are all `long long`: `pre[g]` can be `2 · 10^14`. The line `if (j < i) j = i;` matters when the previous block was a single line that alone held `m` readings.

**Java.**

```java
Arrays.sort(groups, (a, b) -> Long.compare(a[0], b[0]));
for (int t = 0; t < g; t++) {
    v[t] = groups[t][0];
    pre[t + 1] = pre[t] + groups[t][1];
}
long m = pre[g] - k, best = Long.MAX_VALUE;
int j = 0;
for (int i = 0; i < g; i++) {
    if (j < i) j = i;
    while (j < g && pre[j + 1] - pre[i] < m) j++;
    if (j == g) break;
    best = Math.min(best, v[j] - v[i]);
}
```

The comparator uses `Long.compare`, not `a[0] - b[0]`: a subtraction of 2 `long` readings cannot overflow here, but the habit avoids the classic bug with `int` comparators, where `a - b` overflows and the sort order breaks.

**Why is it correct?** By the swap argument, some best choice keeps a block of sorted neighbours. Let its first reading be `v[i]`, where `i` is the first sorted line with that reading. Taking every copy of `v[i]` into the block costs nothing, since they are all equal to the first reading, and it can only let the block reach `m` readings sooner. So the best block that starts at reading `v[i]` ends at the first line `j` where lines `i..j` hold at least `m` readings, and its spread is `v[j] - v[i]`. That is exactly the `j` that the 2 pointers (or the binary search) find. We do this for every start and take the smallest spread, so we cannot miss the best block.

**Complexity boxes.** The brute force is O(g^2). Sorting costs O(g log g), and nothing can avoid ordering the readings in a comparison model. The 2 pointers add O(g). So O(g log g) in all.

## Writing The Solution

The code is short once "sort, prefix counts, window" is clear. Sanity checks first:

- Are the lines sorted by reading, with their counts moving along?
- Is `pre` of size `g + 1` with `pre[0] = 0`, so `pre[j + 1] - pre[i]` counts lines `i..j`?
- Are `pre`, `N`, `k` and `m` 64-bit?
- Does `j` start at `i` when it fell behind?
- Does the loop stop when `j` runs past the end, and is `best` set at least once? (It is: from `i = 0` all `N ≥ m` readings are available.)
- Does `k = 0` give max minus min, and `k = N - 1` give 0?

**About the input size.** The largest tests have `2 · 10^5` lines, about 800 KB. C++ uses `ios::sync_with_stdio(false)` with `cin.tie(nullptr)`, and Java uses the small `In` class instead of `Scanner`. Sorting `2 · 10^5` pairs takes a few milliseconds.

**What `int` counts look like.** In the test with 3 lines of `10^9` readings each and `k = 1500000000`, the true `N` is `3 · 10^9`. A Java solution that keeps `pre` in an `int` gets `pre[3] = -1294967296`, so `m` and every comparison is wrong, and it prints nonsense. The spread itself, at most `2 · 10^9`, would fit in an `int`; the counts do not.

**Where the 2-pointer loop can go wrong.** The test `j < g && pre[j + 1] - pre[i] < m` must check `j < g` first. When `j == g`, `pre[j + 1]` is `pre[g + 1]`, 1 past the end of the array: in C++ that reads memory it does not own, and in Java it throws. The `&&` stops at the first false part, so writing the bound check first is enough. The `break` after the loop then handles "no block from here".

**Test it against the brute force.** A small script that makes random logs with up to 8 lines, small readings and counts, runs both programs and stops at the first difference, finds the greedy end-trimming bug and the "lines are readings" bug within a few tries. It will not find `int` counts, because small inputs have small `N`; that needs a test with counts near `10^9`, which is why the hidden tests have some.

[[code-tabs]]

The Python, C++, Java and JavaScript versions all sort the lines, build `pre` and move `j` forward. The C version uses the closed binary search for each start instead, with the same result. JavaScript keeps counts as numbers: `2 · 10^14` is far below `2^53`, so every total is exact.

## Testing / Reflection

Let's run the code on Sample 1. We watch the window grow from the first start, then each start's spread.

[[visual:trim-window-dry-run]]

From 3 the window grows to 12 (spread 9), from 10 it already reaches 12 (spread 2), and from 11 only 5 readings remain, so the search stops. The answer is 2.

**Time complexity:** O(g log g) for the sort, plus O(g) for building `pre` and moving the 2 pointers. For `g = 2 · 10^5` that is a few million steps, against about `4 · 10^10` for the brute force when few readings are thrown away.

**Space complexity:** O(g) for the sorted lines and `pre`. It never depends on `N`, which can be `2 · 10^14`.

Interesting observations:

- **Max minus min means "sort first".** After sorting, the extremes of any block are its ends, and the best choice is always a block.
- **A swap argument proves the window.** Replacing an end reading with a skipped middle reading never makes the spread worse.
- **Compressed input stays compressed.** Prefix sums over counts measure a block in readings without ever writing the readings out.
- **The end only moves forward.** That is the condition for 2 pointers, and also the reason a "first true" binary search works.
- **Local greedy rules fail.** Trimming the end that sticks out most looks 1 step ahead; trying every window looks at all of them.

How we tested it:

- The brute force, walking and rescanning every block, checked every small test.
- Unsorted lines and repeated readings on different lines check the sort and the counting.
- Tests with `k = 0`, `k = N - 1` and the best block in the middle check the ends of the range.
- Counts near `10^9` and `N` up to `3 · 10^9` and beyond catch `int` counts.
- Small random logs catch the greedy end trimming.
- `2 · 10^5` lines with `k` small (or 0) catch the O(g^2) walk.

Common mistakes:

- Treating each line as 1 reading.
- Expanding the counts into a list of readings.
- Trimming the ends with a local greedy rule.
- Keeping counts or `k` in `int`.
- Forgetting `if (j < i) j = i`, so a start whose own line holds `m` readings is measured against an older end.
- Not sorting, or sorting the readings without their counts.

Related problems in this chapter: `crate-pairs-divisible-loads` (counting instead of trying every pairing), `kth-free-locker` (sort, then a "first true" search over a running count) and `oven-batches-with-cooldown` (another problem where the answer comes from counts, not from simulating).

Interview follow-ups:

- **What if Meena may throw away at most `k` readings?** Throwing away more never increases the spread, so the answer is the same as for exactly `k`.
- **What if she must throw away readings only from the ends of the day's order (the log's order), not by value?** Then the kept readings are a window in time, not in value, and the spread of a sliding window needs a monotonic deque.
- **What if there are many questions with different `k`?** Each question is the same 2-pointer pass with a different `m`: O(g) per question after 1 sort.
- **What if the spread must be at most `D`, and you want the fewest readings thrown away?** Sort, then for each start the largest end with `v[j] - v[i] ≤ D` (2 pointers again), and keep the block with the most readings.
- **What if new lines arrive one by one, and after each you must answer again?** Insert each new line into a sorted list and rerun the 2-pointer pass: O(g) per answer. Faster updates need a balanced tree with counts, which comes later in the course.

**Revision card:** sort lines by reading; `pre` over counts (64-bit); `m = N - k`; for each start `i`, the end `j` is the first line with `pre[j + 1] - pre[i] ≥ m`; `j` only moves forward; answer `min v[j] - v[i]`.

**When the answer depends on the largest minus the smallest of what you keep, sort first: the best choice is a block of neighbours, and only its 2 ends matter.**
