## Problem

**Given the colours `c[1..n]` of a row of tiles and a strip length `k`, print the fewest repaints that make some strip of `k` consecutive tiles all one colour.**

```
Input:
8 4
6 1 6 3 6 3 3 3

Output:
1
```

The strips of 4 tiles are `6 1 6 3`, `1 6 3 6`, `6 3 6 3`, `3 6 3 3` and `6 3 3 3`. Their most common colour appears 2, 2, 2, 3 and 3 times, so they need 2, 2, 2, 1 and 1 repaints. The best is 1.

## Understand The Problem

Let's not jump to code. There are 2 choices hidden in the statement: **which strip** and **which colour**. Let's take them one at a time.

- **A strip** is `k` tiles in a row: indexes `s` to `s + k - 1`. There are `n - k + 1` strips.
- **For 1 fixed strip, which colour should it become?** Every tile that already has the target colour is free; every other tile costs 1. So the cost of a strip with target colour `x` is `k - (tiles of colour x in the strip)`. To make that small, pick the colour with the **most** tiles in the strip.
- **So the cost of a strip is `k - maxf`,** where `maxf` is the largest count of any colour inside it.
- **The answer is the smallest cost over all strips.** Equivalently, `k` minus the largest `maxf` of any strip.

Could the best target colour be one that does not appear in the strip at all? Then all `k` tiles are repainted, which is never better than keeping at least 1 tile. So we only ever need the colours inside.

Here is Sample 1 as a table:

| start (0-based) | strip | counts | maxf | cost `k - maxf` |
|---|---|---|---|---|
| 0 | 6 1 6 3 | 6: 2, 1: 1, 3: 1 | 2 | 2 |
| 1 | 1 6 3 6 | 6: 2, 1: 1, 3: 1 | 2 | 2 |
| 2 | 6 3 6 3 | 6: 2, 3: 2 | 2 | 2 |
| 3 | 3 6 3 3 | 3: 3, 6: 1 | 3 | 1 |
| 4 | 6 3 3 3 | 3: 3, 6: 1 | 3 | 1 |

The smallest cost is 1. Look at row 2: 2 colours with 2 tiles each. Repainting "the other colour" there costs 2, not 1. The number of colours does not decide the cost; the largest count does.

> **Note:** The quantity to track is "the largest count of any colour inside the window", not "how many colours are inside". These are easy to mix up, because both come from the same frequency table. The first decides the cost; the second only gives a lower bound on it.

The shape of the solution, before we know it:

```
read n, k and c[1..n] -> slide 1 window of k tiles -> keep the largest colour count maxf -> answer = min of k - maxf
```

### Questions about the input

- How many tiles? **From 1 to 2 · 10^5.**
- How long is a strip? **From 1 to `n`.** With `k = 1` every strip is 1 tile and the answer is 0. With `k = n` there is only 1 strip.
- How big is a colour number? **From 1 to 10^9.** Too big to index an array directly, so we compress the colours or use a map.
- Can 2 colours tie for the most tiles? **Yes.** Then either one can be kept; the cost is the same.

### Questions about the output

- How many numbers? **Exactly 1.**
- How big can it be? At most `k - 1`, because every strip has at least 1 tile of some colour. That fits in an `int`.
- Can it be 0? **Yes,** whenever some strip is already 1 colour, for example when `k = 1`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand. We use 0-based indexes from here on: tile 1 is index 0, and the strip that ends at index `i` covers indexes `i - k + 1` to `i`.

**Example 1:** Sample 1, `c = 6 1 6 3 6 3 3 3`, `k = 4` → `1`.

**Why this example?** The most common colour changes: it is 6 at first and 3 at the end, and in the middle 6 and 3 tie. It also has a moment where the largest count must go **down**: when the strip moves from `6 1 6 3` to `1 6 3 6`, a 6 comes in before the old 6 goes out, so for a moment colour 6 seems to have 3 tiles. A careless program keeps that 3 and ends up printing 0.

**Example 2:** `c = 1 1 4 4 9`, `k = 4` → `2`.

**Why this example?** The strip `1 1 4 4` has only 2 colours, yet it needs 2 repaints. A solution that says "repaints = colours - 1" prints 1.

**Example 3:** `c = 7 7 7 7 7 7`, `k = 3` → `0`.

**Why this example?** Every strip is already 1 colour. The answer is 0, and a program that lets its largest count grow past `k` would print a negative number.

**Example 4:** `c = 5 5 5 2 9 2 9`, `k = 3` → `0`.

**Why this example?** The best strip is the very first one, and after it colour 5 leaves for good. Later strips have a largest count of only 2. The first window must be checked, and the largest count must fall as 5 leaves.

Let's start from index 0 and work out Example 1 by hand. We keep `f[colour]`, the count of each colour inside the window, and `maxf`. Each step adds tile `i` first; then, if `i ≥ k`, removes tile `i - k`. So for a moment, between the add and the remove, the window holds `k + 1` tiles.

- Index 0, colour 6 in: `f = {6: 1}`, `maxf = 1`. Not full.
- Index 1, colour 1 in: `f = {6: 1, 1: 1}`, `maxf = 1`. Not full.
- Index 2, colour 6 in: `f[6] = 2`, `maxf = 2`. Not full.
- Index 3, colour 3 in: `f = {6: 2, 1: 1, 3: 1}`, `maxf = 2`. Full for the first time: strip 0 to 3 costs `4 - 2 = 2`. **Best: 2.**
- Index 4, colour 6 in: `f[6] = 3`, `maxf = 3`. That 3 counts 5 tiles, indexes 0 to 4. Now index 0, a 6, goes out: `f[6] = 2`. **Is `maxf` still 3?** No colour has 3 tiles in the real window `1 6 3 6`. `maxf` must drop to 2. Cost `4 - 2 = 2`. Best still 2.
- Index 5, colour 3 in: `f[3] = 2`. Index 1, a 1, goes out: `f[1] = 0`. Window `6 3 6 3`: 6 and 3 both have 2, `maxf = 2`. Cost 2.
- Index 6, colour 3 in: `f[3] = 3`, `maxf = 3`. Index 2, a 6, goes out: `f[6] = 1`. Window `3 6 3 3`: `maxf = 3`. Cost 1. **Best: 1.**
- Index 7, colour 3 in: `f[3] = 4`, `maxf = 4` for a moment. Index 3, a 3, goes out: `f[3] = 3`, so `maxf` drops back to 3. Window `6 3 3 3`: cost 1. Best stays 1.

The answer is 1. 2 times in this run, `maxf` had to go down after a removal. Going up is easy (compare with the new count). Going down is the whole difficulty.

Observations:

- **Adding a tile can only raise `maxf`, and only to the new count of that colour.** So `maxf = max(maxf, f[x])` after adding `x` is enough.
- **Removing a tile can lower `maxf` by at most 1.** Only 1 colour's count changes, and only by 1. If that colour was the only one with `maxf` tiles, the new largest count is `maxf - 1` (that same colour now has it). Otherwise `maxf` stays.
- **So we need to know: how many colours have exactly `maxf` tiles?** If the answer drops to 0 when a tile leaves, `maxf` goes down by 1.
- **A "count of counts" answers that.** Keep `cnt[c]` = the number of colours with exactly `c` tiles in the window. Then "is anyone else at `maxf`?" is just `cnt[maxf] > 0`.

**A wrong turn first.** The natural first program keeps `f` and raises `maxf` on every add, but has no way to lower it, so it never does. On Example 1, at index 4 the count of 6 briefly reaches 3, `maxf` becomes 3, and it stays 3. The strip `1 6 3 6` is then priced at `4 - 3 = 1`. At index 7 `maxf` reaches 4, and the strip `6 3 3 3` is priced at 0. **But this gives the wrong answer!** That program prints 0, and the answer is 1. **Lesson: a maximum over a sliding window is not a running maximum. When things leave, the maximum can fall, and you need extra information to know when.**

**A second wrong turn.** Someone looks at the frequency map and uses its size: "the strip has `distinct` colours, keep 1 of them, repaint the others: `distinct - 1`". On Example 2, the strip `1 1 4 4` has 2 colours, so this says 1 repaint. **But this gives the wrong answer!** Making `1 1 4 4` all one colour needs 2 repaints. **Lesson: "repaint the other colours" means repaint every tile of them. Count tiles, not colours: the cost is `k - maxf`.**

**A third wrong turn, about the moment of the check.** A program that checks the strip right after adding, before removing the tile that leaves, sees `k + 1` tiles. Its `maxf` can be `k + 1` (Example 3 gives `3 - 4 = -1`). **Lesson: check a window only when it holds exactly `k` tiles: after the remove step, in its own `if (i >= k - 1)`.**

### Brute force

The plain way: for every strip, count its colours from scratch.

```
best = k
for s = 0 .. n - k:
    clear the counts
    top = 0
    for j = s .. s + k - 1:
        f[c[j]] += 1
        top = max(top, f[c[j]])
    best = min(best, k - top)
print best
```

It is clearly correct: each strip is counted on its own, and `k - top` is its cost.

How slow is it? `n - k + 1` strips, `k` tiles each, plus clearing the counts: about `2 · (n - k + 1) · k` steps. With `n = 2 · 10^5` and `k = 10^5` that is about `2 · 10^10`, and the C++ version (even with compressed colours and a plain array) runs for more than 5 seconds against a 1 second limit. It is a fine checker for small tests.

Where is the waste? Neighbouring strips share `k - 1` tiles, and their counts differ in exactly 2 places: the colour that came in and the colour that left. The brute force recounts all `k`.

### Optimal

Slide 1 window and keep 3 things:

- `f[x]`: how many tiles of colour `x` are inside.
- `cnt[c]`: how many colours have exactly `c` tiles inside (for `c ≥ 1`).
- `maxf`: the largest `c` with `cnt[c] > 0`.

**Add colour `x`** (tile `i` comes in):

```
cnt[f[x]] -= 1      (if f[x] > 0)
f[x] += 1
cnt[f[x]] += 1
maxf = max(maxf, f[x])
```

**Remove colour `y`** (tile `i - k` goes out, only when `i ≥ k`):

```
cnt[f[y]] -= 1
if f[y] == maxf and cnt[maxf] == 0: maxf -= 1
f[y] -= 1
cnt[f[y]] += 1      (if f[y] > 0)
```

**Check** (when `i ≥ k - 1`): the window holds exactly `k` tiles, so `best = min(best, k - maxf)`.

Why is `maxf - 1` the right new value? The removed colour `y` had `maxf` tiles and now has `maxf - 1`, so some colour has `maxf - 1`. No colour has `maxf` any more (that is what `cnt[maxf] == 0` says), and no colour has more than `maxf`, because `maxf` was the largest. So the new largest is exactly `maxf - 1`.

Let's walk the steps of Example 1 that matter, with `cnt` written as `count: colours`:

| i | in | out | f after | cnt after | maxf | cost |
|---|---|---|---|---|---|---|
| 3 | 3 | - | 6: 2, 1: 1, 3: 1 | 1: 2, 2: 1 | 2 | 2 |
| 4 | 6 | 6 | 6: 2, 1: 1, 3: 1 | 1: 2, 2: 1 | 3 → 2 | 2 |
| 5 | 3 | 1 | 6: 2, 3: 2 | 2: 2 | 2 | 2 |
| 6 | 3 | 6 | 6: 1, 3: 3 | 1: 1, 3: 1 | 3 | 1 |
| 7 | 3 | 3 | 6: 1, 3: 3 | 1: 1, 3: 1 | 4 → 3 | 1 |

At `i = 4`, adding 6 makes `f[6] = 3`, `cnt[3] = 1` and `maxf = 3`. Removing the old 6 takes `cnt[3]` back to 0, and since 3 was `maxf`, it drops to 2. At `i = 5`, colour 1 leaves with count 1 → 0; it was not at `maxf`, so nothing changes there. At `i = 7` the same colour comes in and goes out, `maxf` rises to 4 for a moment and falls back to 3.

**Compression.** Colours go up to `10^9`, so for arrays, map each colour to a small index: copy, sort, remove duplicates, and replace each colour by its position with binary search. Then `f` is an array of size `m` (the number of different colours) and `cnt` is an array of size `k + 2` (a count can reach `k + 1` for a moment, between the add and the remove). A hash map for `f` also works; `cnt` is always a plain array, because counts are small.

> **Note:** You could avoid the `k + 1` moment by removing first and adding second. Then every count stays at most `k`. Both orders work with the `cnt` rule. What does not work is checking the window between the add and the remove.

**C++.**

```cpp
// a[i] already compressed to 0..m-1
vector<int> f(m, 0), cnt(k + 2, 0);
int maxf = 0, best = k;
for (int i = 0; i < n; i++) {
    int x = a[i];                         // tile i comes in
    if (f[x] > 0) cnt[f[x]]--;
    f[x]++;
    cnt[f[x]]++;
    maxf = max(maxf, f[x]);
    if (i >= k) {
        int y = a[i - k];                 // tile i - k goes out
        cnt[f[y]]--;
        if (f[y] == maxf && cnt[maxf] == 0) maxf--;
        f[y]--;
        if (f[y] > 0) cnt[f[y]]++;
    }
    if (i >= k - 1) best = min(best, k - maxf);
}
```

**Java.**

```java
// a[i] already compressed to 0..m-1
int[] f = new int[m], cnt = new int[k + 2];
int maxf = 0, best = k;
for (int i = 0; i < n; i++) {
    int x = a[i];                         // tile i comes in
    if (f[x] > 0) cnt[f[x]]--;
    f[x]++;
    cnt[f[x]]++;
    maxf = Math.max(maxf, f[x]);
    if (i >= k) {
        int y = a[i - k];                 // tile i - k goes out
        cnt[f[y]]--;
        if (f[y] == maxf && cnt[maxf] == 0) maxf--;
        f[y]--;
        if (f[y] > 0) cnt[f[y]]++;
    }
    if (i >= k - 1) best = Math.min(best, k - maxf);
}
```

In Java, compression is `a.clone()`, `Arrays.sort`, a loop that keeps the first copy of each value, and `Arrays.binarySearch(ids, 0, m, a[i])` for each tile. The full programs are in the tabs below.

**Why is it correct?** After each full step, `f` holds the true counts of the window, because every tile was added once and removed once, `k` steps later. `cnt[c]` is the number of colours whose `f` equals `c`, because every change of an `f` value moves that colour from 1 bucket to the next. `maxf` is the largest `c` with `cnt[c] > 0`: it rises with every add that beats it, and it falls by exactly 1 whenever its bucket empties, which (as shown above) is the only way the largest count can change on a removal. So at each check, `k - maxf` is the true cost of the strip, and `best` is the smallest over all `n - k + 1` strips.

**Another way to see `cnt`.** Think of the colours as people standing on a staircase, each on the step of their count. Adding a tile moves 1 person up 1 step; removing moves 1 person down 1 step. `maxf` is the highest step with somebody on it. When the last person leaves the top step, they can only go down 1, so the new top is 1 step lower. `cnt` is just "how many people stand on each step".

**Complexity boxes.** The brute force is O(n · k). What could be better? A multiset of the counts, or a heap with lazy deletion, would also give the window maximum in O(log n) per step. The count of counts does it in O(1), because counts change by only 1 at a time. Compression costs O(n log n) once. We cannot beat O(n), because every tile must be read.

## Writing The Solution

If the 3 arrays and the staircase are clear, the code is short. Sanity checks first:

- Is `cnt` large enough for a count of `k + 1` (if you add before you remove)?
- On add, is the colour moved from bucket `f[x]` to bucket `f[x] + 1`, and is `maxf` raised?
- On remove, is `maxf` lowered only when the leaving colour was at `maxf` and its bucket is now empty?
- Is `maxf` lowered before `f[y]` changes, so you compare the old count?
- Is the window checked only when it holds exactly `k` tiles?
- Is the cost `k - maxf`, not the number of colours minus 1?

**About the input size.** The largest tests have 2 · 10^5 tiles and up to about 800 KB of input, so C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, and Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`). The output is 1 number.

**Test it against the brute force.** This structure has 4 small updates that must happen in the right order, so a stress test is worth the 5 minutes. Generate rows with `n` up to 12, colours from 1 to 3 (so counts move a lot), and every `k`; compare with the brute force; stop at the first difference. Our reference passed 1500 such tests. A version that forgets to lower `maxf` fails within the first few dozen, and a version that checks between the add and the remove fails on any row with `k + 1` equal tiles in a row.

[[code-tabs]]

The C++, Java and C versions compress the colours and use plain arrays. The Python and JavaScript versions keep `f` in a dictionary or `Map` and `cnt` in a list; in them, a colour whose count falls to 0 keeps its key with value 0. That is harmless here, because nothing reads the size of `f`; only `cnt` and `maxf` decide the answer.

## Testing / Reflection

Let's run the code on Sample 1. Watch `maxf`: it rises when a tile comes in, and 2 times it has to fall back after a tile leaves.

[[visual:most-common-dry-run]]

The first 3 full strips cost 2. A third 6 makes `maxf` 3 for a moment, and the removal of the old 6 brings it back to 2. Colour 3 then reaches 3 tiles, and the last 2 strips cost 1. The answer is 1.

**Time complexity:** O(n log n) for the compression, then O(1) per step of the slide, so O(n log n) in all, or O(n) expected with a hash map instead of compression. For `n = 2 · 10^5` that is a few million simple steps, against up to `2 · 10^10` for the brute force.

**Space complexity:** O(n) for the colours, O(m) for `f` and O(k) for `cnt`.

Interesting observations:

- **The cost of a window is `k - maxf`.** Keep the majority, repaint the rest. The number of colours is not the cost.
- **Window maximums need a way down.** A running maximum only climbs. In a window things leave, and you need to know whether the top is still occupied.
- **Counts move by 1, so the top moves by at most 1.** That is why a simple count of counts beats a heap here.
- **Order of in and out matters for what you may read.** Between the add and the remove the window has `k + 1` tiles; never price it then.
- **A curious fact.** If you remove before you add, and you only want the smallest cost over all windows, a `maxf` that is never lowered still gives the right final answer: its value is always the largest count seen in some real window so far, so `k - maxf` only drops when a real window is that good. The famous "longest run after `t` changes" trick uses this. It breaks the moment you add before you remove, or need the cost of each window. Do not rely on it unless you can prove it for your loop.

How we tested it:

- The brute force, recounting every strip, checked every small test.
- Sample 1, the `peak` tests (1 stretch where colour 1 is very common, then it leaves) and the `skew` tests catch a `maxf` that never goes down.
- Sample 2 and the edge tests with pairs of colours catch "colours - 1".
- Example 3 (1 colour everywhere) catches checking the window while it holds `k + 1` tiles.
- Tests with `k = 1`, `k = n` and colours up to `10^9` cover the ends of the limits and the compression.
- 2 · 10^5 tiles with `k` between `6 · 10^4` and `10^5` catch the recount of every strip.

Common mistakes:

- Raising `maxf` on add but never lowering it on remove.
- Using the number of colours instead of the largest count.
- Lowering `maxf` after changing `f[y]`, so the comparison uses the new count.
- Sizing `cnt` as `k` when a count can briefly reach `k + 1`.
- Checking the window between the add and the remove.
- Indexing an array directly by colours up to `10^9`.

Related problems in this chapter: `exact-d-distinct-windows` (the same sliding frequency table, tracking the number of keys), `min-recolor-k-run` (only 2 colours, where the largest count is just a sliding count of 1 colour) and `window-all-distinct-count` (windows where every count is 1).

Interview follow-ups:

- **What if you must print the cost of every strip, not just the best?** Print `k - maxf` at every check. Now lowering `maxf` correctly is essential; no shortcut helps.
- **What if the strip length is free, and you have a budget of `t` repaints: what is the longest strip you can make one colour?** Use 2 pointers: grow the right end, and shrink the left end while `length - maxf > t`. This is where the never-lowered `maxf` trick from the observations shines.
- **What if only 2 colours exist?** Then `maxf` is `max(count of colour A, k - count of colour A)`, a plain sliding count. That is `min-recolor-k-run`.
- **What if repainting colour `x` into colour `y` has a cost `w(x, y)`?** The cost of a strip into target `y` is `sum over x of f[x] · w(x, y)`. With few colours you can keep that sum for every `y` while sliding.
- **What if the tiles form a circle?** Append the first `k - 1` tiles to the end and slide over the longer row, checking only windows that start in the original row.

**Revision card:** cost of a window = `k - maxf`; keep `f[x]` and `cnt[c]`; add: move `x` up 1 bucket, `maxf = max(maxf, f[x])`; remove: if `y` was at `maxf` and the bucket empties, `maxf--`, then move `y` down; check only full windows; O(n) after compression.

**A maximum inside a sliding window must be able to fall: keep enough information, here a count of counts, to know when the top step is empty.**
