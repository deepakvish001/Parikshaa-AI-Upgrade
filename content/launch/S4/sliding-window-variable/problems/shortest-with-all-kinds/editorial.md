## Problem

**Given a row of `n` stalls where stall `i` sells sweet number `a[i]`, print the shortest block of stalls `l` to `r` that holds every sweet number appearing anywhere in the row. On a tie print the block with the smallest `l`.**

```
Input:
10
40 40 15 40 40 27 27 15 15 40

Output:
3 6
```

The row sells 3 kinds of sweet: 40, 15 and 27. No block of 3 stalls has all 3 kinds. Three blocks of 4 stalls do: stalls 3 to 6, 5 to 8 and 7 to 10. The first of them wins, so we print `3 6`.

## Understand The Problem

Let's read the story carefully, because 2 small words in it decide the whole solution: "every" and "kind".

- **A kind** is a sweet number. 2 stalls with the number 40 sell the same sweet. So the row `40 40 15` has 3 stalls but only 2 kinds.
- **The target** is not given to us. It is "every kind that appears in the row". So the first job is to find how many different numbers the row has. Let's call that `k`.
- **A block is good** when it holds `k` different numbers. How many times each number appears inside the block does not matter, as long as it is at least once.
- **The answer** is the shortest good block, and among the shortest ones, the one that starts first.

Here is Sample 1 with its stall numbers, 1-based as in the statement and 0-based as in code:

| sweet | 40 | 40 | 15 | 40 | 40 | 27 | 27 | 15 | 15 | 40 |
|---|---|---|---|---|---|---|---|---|---|---|
| stall (1-based) | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| index (0-based) | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |

The block of stalls 3 to 6 is `15 40 40 27`: it has 15, 40 and 27, so it is good. It has 2 copies of 40, which is fine. In 0-based code that block is `a[2..5]`, and we must add 1 to both ends when we print.

**Is there always an answer?** Yes. The whole row is a block, and by definition it holds every kind of the row. So unlike many "shortest window" problems, there is no "no answer" case here. That is easy to forget in code, and it is one of the traps we will meet.

> **Note:** The sweet numbers go up to 10^9. They are names, not sizes. We never add them or compare their sizes in any meaningful way; we only ask "is this the same sweet as that one?". So a number like 1000000000 is just a long name.

The shape of the solution, before we know it:

```
read n and a -> count the different sweets k -> slide a window -> print l and r (1-based)
```

### Questions about the input

- How many stalls? **From 1 to 10^5.**
- How big is a sweet number? **From 1 to 10^9.** Too big to use as an index into an array.
- Can all stalls sell the same sweet? **Yes.** Then `k = 1` and the answer is `1 1`.
- Can all stalls sell different sweets? **Yes.** Then `k = n` and the answer is the whole row, `1 n`.

### Questions about the output

- What do we print? **2 numbers, `l` and `r`, 1-based.** Not the length, and not the sweets.
- Can the answer be the whole row? **Yes,** and that case must not be skipped.
- What on a tie? **The block with the smallest `l`.**
- Can there be 2 correct outputs? **No:** the shortest length is 1 number, and the leftmost block of that length is 1 block.

Now we know the task exactly. Let's look for the solution.

## Coming Up With The Solution

Let's work through some small rows by hand.

**Example 1:** `40 40 15 40 40 27 27 15 15 40` → `3 6`.

**Why this example?** It has 3 kinds with very different counts: 40 appears 5 times, 27 only twice. The first good block we meet is long (stalls 1 to 6), and it gets shorter twice as we drop the 40s at its front. It also has 3 shortest blocks that tie, so it tests the leftmost rule.

**Example 2:** `100 200 300 400` → `1 4`.

**Why this example?** Every stall is a different sweet, so the only good block is the whole row. A program that thinks "a real answer is always shorter than the row" fails here.

**Example 3:** `7 7 1000000000 1000000000 7 7` → `2 3`.

**Why this example?** It has a sweet number at the top of the range, 10^9. A program that counts sweets in an array indexed by the sweet number needs an array of 10^9 cells, which does not fit in memory, or it writes outside a smaller array. And the 2 shortest blocks `7 1000000000` and `1000000000 7` tie, with the first one winning.

**Example 4:** `9 9 9 9 9 8` → `5 6`.

**Why this example?** The sweet 8 is sold only at the last stall, so every good block ends at stall 6. The shortest one starts at stall 5. This shape, a needed kind only at the very end, is what makes the slow solution slow.

Now let's solve Example 1 by hand, starting from the first stall, the way we would do it on paper: put the left finger on each stall in turn and slide the right finger until the block has all 3 kinds.

- From stall 1: `40 40 15 40 40 27` is the first good block. Stalls 1 to 6, length 6.
- From stall 2: `40 15 40 40 27`, stalls 2 to 6, length 5.
- From stall 3: `15 40 40 27`, stalls 3 to 6, length 4.
- From stall 4: we lost the 15, so the right finger moves to stall 8: `40 40 27 27 15`, length 5.
- From stall 5: `40 27 27 15`, stalls 5 to 8, length 4, a tie.
- From stall 6: the 40s are gone; the right finger moves to stall 10: `27 27 15 15 40`, length 5.
- From stall 7: `27 15 15 40`, stalls 7 to 10, length 4, a tie.
- From stall 8 on: 27 is gone for good, so nothing is good.

The best is length 4, and the first block of length 4 starts at stall 3: `3 6`.

Look at how the right finger moved: 6, 6, 6, 8, 8, 10, 10. **It never went back.** That is the same thing we saw in every shortest-window problem:

- If a block is good, every longer block containing it is good too, because adding stalls never removes a sweet.
- So if the first good end for start `l` is `r`, then for start `l + 1` the first good end is at least `r`.

Observations:

- **First compute `k` over the whole row.** The target is not a fixed number like "3 kinds"; it depends on the input. One pass with a set gives it.
- **Being good is monotone in the block.** Growing keeps it good, shrinking keeps it bad.
- **Both ends only move right.** So a single sliding window visits every candidate.
- **The window needs the number of different sweets in it, at any moment.** That number goes up when a sweet's count goes from 0 to 1, and down when it goes from 1 to 0.

**A wrong turn first.** Many of us write the window with a map from sweet to count, and use the map's size as "how many kinds are in the window". When a stall leaves, we write `cnt[a[l]]--` and move on. On Example 1, the window reaches stalls 1 to 6, and then stall 3 (the only 15 so far) leaves when `l` moves past it. Its count becomes 0, but its key is still in the map. The map still has 3 keys, so the loop thinks the window still has all 3 kinds, keeps shrinking, and records shorter and shorter blocks that do not contain 15 at all. It prints a block of 1 stall. **But this gives the wrong answer!** A key with count 0 is a sweet the window does not have. **Lesson: if you use the map's size as the number of kinds, erase a key the moment its count reaches 0. Or keep your own counter of kinds with count at least 1, and never ask the map its size.**

**A second wrong turn.** Someone writes "the best length starts at `n`, because no block is longer than the row", stores no block yet, and updates only on a strictly shorter block. On Example 2 the only good block is the whole row, of length 4. 4 is not strictly less than 4, so nothing is ever stored, and the program prints whatever its "no block" values are, for example `0 3`. **But this gives the wrong answer!** The whole row is a real candidate. **Lesson: start the best length at `n + 1`, a value no real block can have, so that even the longest real block replaces it.**

### Brute force

The plain way follows our fingers. For every start `l`, make an empty set, and walk `r` to the right, adding `a[r]` to the set. As soon as the set has `k` sweets, the block `l..r` is the shortest good block that starts at `l`. Compare it with the best and stop walking.

```
k = number of different values in a
best = none
for l = 0 .. n - 1:
    seen = empty set
    for r = l .. n - 1:
        add a[r] to seen
        if size of seen == k:
            if r - l + 1 < best length: best = (l, r)
            break
print best l + 1, best r + 1
```

It is correct: every start is tried, and from each start the first good end gives the shortest block from there. The strict `<` keeps the earliest start on a tie.

How slow is it? Take a row of 10^5 stalls where 1 sweet is sold only at the last stall, like Example 4 made long. From every start the walk goes to the end before the set is complete. That is `n + (n - 1) + ... + 1`, about `n^2 / 2 = 5 · 10^9` set insertions. A hash set insertion costs tens of nanoseconds, so this runs for minutes, against a 1 second limit. Our hidden tests have exactly this shape, and the C++ version of this brute force is still running after 10 seconds.

Where is the waste? Each start throws away its set and rebuilds almost the same set for the next start. Moving the start by 1 stall only removes 1 stall from the block, so we should only undo that 1 stall.

### Optimal

Keep 1 window `a[l..r]` and 1 count map for it.

1. **Count `k`.** Put all `n` sweets into a set; `k` is its size.
2. **Grow `r`.** Add `a[r]`: `cnt[a[r]]++`.
3. **Shrink while good.** While the window holds all `k` kinds: it is a candidate, so record it if `r - l + 1` is strictly shorter than the best. Then remove `a[l]`: `cnt[a[l]]--`, and if the count is now 0, erase the key. Then `l++`.
4. **Print** `best_l + 1` and `best_l + best_len`. The best length starts at `n + 1`.

"Holds all `k` kinds" is `size of cnt == k`, which is correct because we erase at 0. In C++ and Java we use a small trick that avoids the map: first give each different sweet a small id from 0 to `k - 1`, by sorting a copy of the values and finding each value's position with a binary search. Then `cnt` is a plain array of `k` cells, and we keep a counter `have` of the ids whose count is at least 1. `have` plays the role of the map's size: it goes up when a count goes from 0 to 1, and down when a count goes from 1 to 0.

Let's run Example 1 from index 0. `k = 3`.

- `r = 0` to `r = 4` add 40, 40, 15, 40, 40. The window has 2 kinds (40 and 15). Not good.
- `r = 5` adds 27. Now 3 kinds: the window `a[0..5]` is good.
  - Record length 6 at `l = 0`. Remove `a[0] = 40`: its count goes from 4 to 3. Still 3 kinds. `l = 1`.
  - Record length 5 at `l = 1`. Remove 40: count 2. Still good. `l = 2`.
  - Record length 4 at `l = 2`. Remove `a[2] = 15`: its count goes to 0, erase it. 2 kinds. `l = 3`.
- `r = 6` adds 27. Still 2 kinds.
- `r = 7` adds 15. 3 kinds: the window `a[3..7]` is good, length 5. Not below 4.
  - Remove 40: count 1. Still good. `l = 4`.
  - Length 4 at `l = 4` ties, not recorded. Remove `a[4] = 40`: count 0, erase. 2 kinds. `l = 5`.
- `r = 8` adds 15. 2 kinds.
- `r = 9` adds 40. 3 kinds: the window `a[5..9]` is good, length 5.
  - Remove 27: count 1. `l = 6`. Length 4 ties. Remove `a[6] = 27`: count 0, erase. `l = 7`.

The best is `l = 2`, length 4. We print `2 + 1 = 3` and `2 + 4 = 6`: `3 6`. It matches the hand run.

**Why is it correct?** Let the true answer be stalls `a..b` (0-based). The left end of the window can only move past `a` while the window `a..r` is good for some `r < b`, and that would be a good block shorter than the answer, which cannot exist. So when `r` reaches `b`, the window `l..b` with `l ≤ a` contains the answer and is good. The `while` then shrinks it 1 stall at a time and records every step, and it cannot become bad before `l` reaches `a`, because every window on the way contains `a..b`. So `a..b` is recorded. Ties: for a fixed length, blocks that end later also start later, and `r` only grows, so the first block of the best length we record is the leftmost, and strict `<` never replaces it.

**Why is it fast?** `r` takes `n` steps. `l` also takes at most `n` steps in total over the whole run, because it only grows. Each step is O(1) on average with a hash map, or O(1) with compressed ids. Counting `k` with a hash set is O(n) on average; with sorting it is O(n log n). Each stall enters the window once and leaves at most once, which is the amortised argument of the lesson.

> **Note:** The `while` never empties the window into nonsense. When `l` passes `r`, the window holds no sweets, but `k ≥ 1`, so "the window has `k` kinds" is false and the loop has already stopped. No `l <= r` check is needed.

**C++.**

```cpp
vector<int> vals(a.begin(), a.end());
sort(vals.begin(), vals.end());
vals.erase(unique(vals.begin(), vals.end()), vals.end());
int k = vals.size();
vector<int> id(n);
for (int i = 0; i < n; i++) id[i] = lower_bound(vals.begin(), vals.end(), a[i]) - vals.begin();
vector<int> cnt(k, 0);
int have = 0, bestLen = n + 1, bestL = 0, l = 0;
for (int r = 0; r < n; r++) {
    if (cnt[id[r]]++ == 0) have++;
    while (have == k) {
        if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestL = l; }
        if (--cnt[id[l]] == 0) have--;
        l++;
    }
}
cout << bestL + 1 << ' ' << bestL + bestLen << '\n';
```

`sort`, `unique` and `lower_bound` turn each sweet number into an id from 0 to `k - 1`. The window then works on a plain `vector<int>`, which is faster than an `unordered_map` and has no bad cases. `cnt[id[r]]++ == 0` reads the old count before adding: it is true exactly when a new kind enters.

**Java.**

```java
int[] vals = a.clone();
Arrays.sort(vals);
int k = 0;
for (int i = 0; i < n; i++) if (i == 0 || vals[i] != vals[i - 1]) vals[k++] = vals[i];
int[] id = new int[n];
for (int i = 0; i < n; i++) id[i] = Arrays.binarySearch(vals, 0, k, a[i]);
int[] cnt = new int[k];
int have = 0, bestLen = n + 1, bestL = 0, l = 0;
for (int r = 0; r < n; r++) {
    if (cnt[id[r]]++ == 0) have++;
    while (have == k) {
        if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestL = l; }
        if (--cnt[id[l]] == 0) have--;
        l++;
    }
}
System.out.println((bestL + 1) + " " + (bestL + bestLen));
```

Java has no `unique`, so the loop over the sorted copy keeps each value once and leaves the first `k` cells as the list of kinds. `Arrays.binarySearch(vals, 0, k, a[i])` searches only those `k` cells. A `HashMap<Integer, Integer>` with `merge(x, -1, Integer::sum)` and a `remove` at 0 also works and is simpler to write, but boxing every count makes it several times slower.

**Complexity boxes.** The brute force is O(n^2). Could binary search on the length help? Yes: if a good block of length `L` exists, a good block of every longer length exists, and one length can be checked with a fixed-size window in O(n). That gives O(n log n), but it is more code, and the variable window does it in 1 pass. We cannot beat O(n), because every stall must be read.

## Writing The Solution

If the window loop is clear, the code is short. Sanity checks first:

- Is `k` the number of **different** sweets in the whole row, not `n`?
- Does "the window has `k` kinds" use either the map size **with erase at 0**, or a separate `have` counter?
- Is the best length started at `n + 1`, so the whole row can be recorded?
- Is the comparison strict, `<`, so the earliest block wins a tie?
- Is the record inside the `while`, before the stall at `l` is removed?
- Are both printed numbers 1-based: `best_l + 1` and `best_l + best_len`?
- Is no array indexed by a raw sweet number?

**About the input size.** A row of 10^5 numbers of up to 10 digits would be about 1.1 MB, over the 900 KB limit of a test. So the longest tests use sweet numbers up to 10^5, and the tests with numbers near 10^9 have up to 7 · 10^4 stalls. That is still about 700 KB, so C++ uses `ios::sync_with_stdio(false)` with `cin.tie(nullptr)`, and Java reads through the small `In` class with a `BufferedReader`.

**Why not an array indexed by the sweet number?** It is tempting: `int cnt[100001]` and `cnt[a[i]]++`. With numbers up to 10^9, `cnt[a[i]]` points far past the end of the array. In C++ that is undefined behaviour: the program may crash, or it may quietly overwrite other memory and print nonsense. An array of 10^9 `int`s would need 4 GB. Compressing to ids, or a hash map, is the fix.

**Test it against the brute force.** A small stress loop with rows of up to 12 stalls and sweet numbers from only 2 to 4 values finds the "no erase" bug and the "best starts at `n`" bug almost at once, because such rows often have the whole row as the answer and often lose a kind when the window shrinks. Mix in large sweet numbers too, so the "number as index" bug shows up.

[[code-tabs]]

The C++, Java and C versions compress the sweet numbers to ids and keep a `have` counter. The Python and JavaScript versions use a dictionary or a `Map` that deletes a sweet when its count reaches 0, and compare the map's size with `k`. Both ways count the kinds in the window exactly, and the dry run below uses the Python version, so you can watch keys appear and disappear.

## Testing / Reflection

Let's run the code on Sample 1. Watch the window jump forward each time it holds all 3 kinds, and watch a key vanish from `cnt` exactly when the window loses a kind.

[[visual:mela-sweets-dry-run]]

The best block shrinks from 6 stalls to 5 and then 4 at `a[2..5]`. Each later window of 4 stalls only ties, so `3 6` is printed.

**Time complexity:** O(n log n) with sorting to compress the ids, and O(n) on average with a hash map. The window itself is O(n): `r` moves `n` times and `l` at most `n` times. For `n = 10^5` that is a few million simple steps, against about 5 · 10^9 set insertions for the brute force.

**Space complexity:** O(n) for the ids (or the map, which holds at most `k ≤ n` keys).

Interesting observations:

- **The target is computed, not given.** "Every kind of the row" means 1 pass to find `k` before the window starts.
- **A map's size is only a kind counter if zeros are erased.** A key at 0 is a sweet the window does not have.
- **Compression turns big names into small indexes.** Sorting and binary search give each sweet an id from 0 to `k - 1`, and then a plain array is enough.
- **The answer always exists.** The whole row is good, so there is no "none" case, and the code must be able to output the whole row.
- **Shortest windows record inside the shrink.** As in every "shortest valid window" problem, each step of the `while` is a new, shorter candidate.

How we tested it:

- The brute force checked every small test, with rows that use only 2 to 10 sweet numbers so kinds are lost and found often.
- Rows with all different sweets, and rows with a unique sweet at both ends, make the whole row the answer and catch the "best starts at `n`" bug.
- Sample 1 already catches the "never erase" bug: the map keeps a 15 with count 0 and the window shrinks to 1 stall.
- Sweet numbers up to 10^9 in the samples and many tests catch using the number as an array index.
- Rows of 10^5 stalls where 1 sweet appears only at the last stall make the start-by-start walk run for more than 10 seconds.
- Rows where the same sweets repeat in shuffled rounds have many tied shortest blocks and check the leftmost rule.

Common mistakes:

- Using the map's size without erasing keys whose count fell to 0.
- Starting the best length at `n` and missing the whole row.
- Printing 0-based positions, or printing `best_l + best_len + 1` as the end.
- Indexing an array by the sweet number itself.
- Recording the window only once when it becomes good, before shrinking it.
- Using `<=`, which keeps the last of the tied blocks.

Related problems in this chapter: `min-window-all-letters` (the same shortest-window loop, but the needed letters have counts and come from a word), `longest-k-distinct-letters` (a longest window with at most `k` kinds, the mirror image of this one) and `exact-k-distinct-subarrays` (counting windows with exactly `k` kinds by `atMost(k) - atMost(k - 1)`).

Interview follow-ups:

- **What if the grandmother wants only `m` of the kinds, any `m`?** Then the target is "at least `m` kinds": the same window with `have >= m` instead of `have == k`.
- **What if she wants a fixed list of kinds, not all of them?** Count only the listed kinds: `have` goes up when a listed kind's count goes from 0 to 1. Other sweets are ignored.
- **What if the stalls form a circle around the mela ground?** Run the same window over the row written twice, and ignore blocks longer than `n`.
- **What if we must answer for many sub-rows `[L, R]`?** Then each sub-row has its own `k`, and a fresh window per question costs O(R - L). Ask how many questions there are before going further.
- **What if the number of blocks with all kinds is wanted?** For each `r`, after the shrink, `l` is the number of starts whose block `l'..r` is good. Add `l` to a 64-bit total; it can reach about `n^2 / 2 = 5 · 10^9`.

**Revision card:** `k` = number of distinct values; window with counts; `have` (or map size with erase at 0) counts kinds in the window; while `have == k`, record with strict `<` (best starts at `n + 1`), remove `a[l]`, `l++`; print 1-based; compress big values.

**When the target of a window is "everything that appears", compute it first, and make sure the counter of kinds in the window drops the moment a kind's count reaches 0.**
