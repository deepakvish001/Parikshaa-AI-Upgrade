## Problem

**Given a playlist of `n` song ids `a[1..n]` and numbers `k` and `d`, count the slots of `k` consecutive songs that contain exactly `d` different songs.**

```
Input:
8 4 3
7 3 7 5 5 3 3 9

Output:
4
```

The 5 slots of 4 songs are `7 3 7 5` (songs 7, 3, 5: 3 different), `3 7 5 5` (3), `7 5 5 3` (3), `5 5 3 3` (only 5 and 3: 2) and `5 3 3 9` (3). 4 slots have exactly 3 different songs.

## Understand The Problem

Let's not jump to code. First let's pin down the 3 words that carry the problem: slot, different and exactly.

- **A slot** is `k` songs in a row: positions `s` to `s + k - 1`. A playlist of `n` songs has exactly `n - k + 1` slots, 1 for each start `s` from 1 to `n - k + 1`.
- **Different songs** means different ids. A song that plays 3 times in a slot is 1 song. So the number we look at for each slot is the size of the set of its ids.
- **Exactly `d`** means equal to `d`. A slot with fewer different songs does not count, and a slot with more does not count either.

The answer is 1 number: how many of the `n - k + 1` slots pass.

Here is Sample 1 as a table, 1 row per slot:

| start (0-based) | songs in the slot | different songs | counts? |
|---|---|---|---|
| 0 | 7 3 7 5 | 7, 3, 5 → 3 | yes |
| 1 | 3 7 5 5 | 3, 7, 5 → 3 | yes |
| 2 | 7 5 5 3 | 7, 5, 3 → 3 | yes |
| 3 | 5 5 3 3 | 5, 3 → 2 | no |
| 4 | 5 3 3 9 | 5, 3, 9 → 3 | yes |

4 rows say yes, so the answer is 4. Look at rows 2 and 3: the slot moves by 1, song 7 leaves, song 3 comes in, and the count falls from 3 to 2. Why? Because the 7 that left was the **last** 7 in the slot, while the 3 that came in was **not new**: a 3 was already there. That 1 observation is the whole solution.

> **Note:** 2 slots with the same songs in the same order are still 2 slots if they start at different positions. In Sample 2, the slot `6 6` appears 2 times, and both count. We count positions, not patterns.

The shape of the solution, before we know it:

```
read n, k, d and a[1..n] -> slide 1 window of k songs -> keep the number of different songs -> count the full windows where it is d
```

### Questions about the input

- How many songs? **From 1 to 2 · 10^5.**
- How long is a slot? **From 1 to `n`.** With `k = n` there is exactly 1 slot.
- What is `d`? **From 1 to `k`.** A slot of `k` songs can never have more than `k` different songs, so `d > k` would make no sense and does not happen.
- How big is an id? **From 1 to 10^9.** Too big to use as an index into an array directly, so either a map or a compression step is needed.
- Can the same id appear far apart? **Yes.** A song can leave the slot and come back much later.

### Questions about the output

- How many numbers? **Exactly 1.**
- How big can it be? At most `n - k + 1`, so at most `2 · 10^5`. That fits in an `int`; we still use a 64-bit counter out of habit, and it costs nothing.
- Can it be 0? **Yes,** when no slot has exactly `d` different songs, as in Sample 3.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand. We use 0-based positions from here on, because the code uses them: song 1 is index 0, and the slot that starts at index `s` covers indexes `s` to `s + k - 1`.

**Example 1:** Sample 1, `a = 7 3 7 5 5 3 3 9`, `k = 4`, `d = 3` → `4`.

**Why this example?** The count of different songs goes 3, 3, 3, 2, 3. It falls when the last copy of 7 leaves, and comes back when a brand-new song (9) arrives. A song leaving does not always lower the count: the first 7 leaves at the second slot, but another 7 is still inside.

**Example 2:** `a = 5 5 6 6 6 5`, `k = 2`, `d = 1` → `3`.

**Why this example?** It has 2 equal slots (`6 6` at starts 2 and 3), which must both count. It is also the smallest case where a map that never removes keys goes wrong: after song 5 leaves at start 2, a key for 5 with count 0 would still sit in the map, and the size would say 2 instead of 1.

**Example 3:** `a = 4 4 4 4 4`, `k = 3`, `d = 3` → `0`.

**Why this example?** No slot reaches 3 different songs. Every slot has fewer than `d`, so a solution that counts "at most `d`" counts all 3 slots and prints 3.

**Example 4:** `a = 1 2 3 2 1`, `k = 5`, `d = 3` → `1`.

**Why this example?** `k = n`, so the only slot is the very first one. A solution that checks a slot only after a song has left (only when `i ≥ k`) never checks anything and prints 0.

Let's start from index 0 and work out Example 1 by hand. We keep 2 things: `cnt`, how many times each song plays inside the window, and `distinct`, how many songs have a count above 0.

- Index 0, song 7 comes in: `cnt = {7: 1}`, `distinct = 1`. Window not full.
- Index 1, song 3 comes in: `cnt = {7: 1, 3: 1}`, `distinct = 2`. Not full.
- Index 2, song 7 comes in: its count goes 1 → 2, not new: `cnt = {7: 2, 3: 1}`, `distinct = 2`. Not full.
- Index 3, song 5 comes in: new, `distinct = 3`. The window is full for the first time (`i = k - 1 = 3`): slot 0 to 3 has 3 different songs. **Count it: 1.**
- Index 4, song 5 comes in (count 1 → 2, not new). Song at index 0, a 7, goes out: count 2 → 1, still inside. `distinct = 3`. Slot 1 to 4. **Count: 2.**
- Index 5, song 3 comes in (count 1 → 2). Song at index 1, a 3, goes out (2 → 1). `distinct = 3`. Slot 2 to 5. **Count: 3.**
- Index 6, song 3 comes in (2 → 3). Song at index 2, a 7, goes out: count 1 → 0. **Song 7 has left the window: erase it**, `distinct = 2`. Slot 3 to 6 has 2 different songs. Not counted. Still 3.
- Index 7, song 9 comes in: new, `distinct = 3`. Song at index 3, a 5, goes out (2 → 1). Slot 4 to 7. **Count: 4.**

The answer is 4, and we touched each song exactly 2 times: once when it came in, once when it went out.

Observations:

- **The distinct count changes only at 2 moments.** It goes up when a song's count goes from 0 to 1 (a new song arrives), and down when a count goes from 1 to 0 (the last copy leaves). Every other +1 or -1 leaves it alone.
- **The window is full from `i = k - 1` on.** Before that, there are fewer than `k` songs inside and nothing is checked. From `i = k` on, each step adds `a[i]` and removes `a[i - k]`.
- **The order inside 1 step does not matter for the count of a full window.** Whether you add the new song first or remove the old one first, after both the window holds exactly indexes `i - k + 1` to `i`.
- **A map's size is the distinct count only if dead keys are removed.** A key with count 0 is a song that is no longer in the window, but it still adds 1 to `size()`.

**A wrong turn first.** The natural first program uses a map and its size, which is right, but forgets one line: when the count of the song that leaves reaches 0, the key is kept. On Example 2 the map after start 2 holds `{5: 0, 6: 2}`, so `size()` is 2, and the slot `6 6` is not counted. **But this gives the wrong answer!** That program prints 1, and the answer is 3. **Lesson: in a frequency map, "count 0" and "not present" must be the same thing. Erase the key (C++ `erase`, Java `remove`, Python `del`) at the moment its count reaches 0, or keep your own `distinct` counter that only moves on 0 → 1 and 1 → 0.**

**A second wrong turn.** Someone remembers a trick from variable-size windows and writes `if distinct <= d: good += 1`. On Example 3 every slot has 1 different song, `1 ≤ 3`, so it counts 3 slots. **But this gives the wrong answer!** The answer is 0. **Lesson: read the comparison in the statement word by word. "Exactly" is `==`. The "at most" form belongs to a different problem, where windows can grow and shrink.**

**A third wrong turn, about indexes.** A program checks the window inside the `if (i >= k)` block, right after removing `a[i - k]`. That looks tidy, but the first full window ends at `i = k - 1`, before anything is removed. On Example 4, `k = n = 5`, the loop never reaches `i = 5`, and the program prints 0. **But this gives the wrong answer!** The answer is 1. **Lesson: there are `n - k + 1` windows, ending at `i = k - 1, k, ..., n - 1`. Check them in their own `if (i >= k - 1)`, after the remove step.**

### Brute force

The plain way: for every slot, put its songs in a new set and compare the size with `d`.

```
good = 0
for s = 0 .. n - k:
    songs = empty set
    for j = s .. s + k - 1:
        add a[j] to songs
    if size(songs) == d: good += 1
print good
```

It is clearly correct: each slot is looked at on its own, from scratch, so nothing can leak from one slot to the next.

How slow is it? There are `n - k + 1` slots and each costs `k` insertions, so `(n - k + 1) · k` in all. That is largest when `k` is about `n / 2`: with `n = 2 · 10^5` and `k = 10^5` it is about `10^10` insertions into a hash set, and the C++ version runs for more than 5 seconds against a 1 second limit. With a small `k` it would be fast, which is why the large hidden tests use `k` near `n / 2`. It is a fine checker for small tests.

Where is the waste? Slot `s` and slot `s + 1` share `k - 1` songs, yet the brute force throws the set away and rebuilds it. Only 1 song left and 1 song arrived.

### Optimal

Slide 1 window and keep a frequency table of what is inside.

**State.** `cnt[x]` = how many times song `x` plays inside the window, and `distinct` = how many songs have `cnt[x] > 0`.

**Step `i` (from 0 to `n - 1`):**

1. **Song `a[i]` comes in.** If `cnt[a[i]]` was 0, it is a new song: `distinct += 1`. Then `cnt[a[i]] += 1`.
2. **If `i ≥ k`, song `a[i - k]` goes out.** `cnt[a[i - k]] -= 1`. If it became 0, the last copy has left: `distinct -= 1`, and in a map, erase the key.
3. **If `i ≥ k - 1`, the window is full.** It is the slot from `i - k + 1` to `i`. If `distinct == d`, add 1 to the answer.

Let's walk Example 2, `a = 5 5 6 6 6 5`, `k = 2`, `d = 1`:

| i | in | out | cnt after | distinct | slot | counts? |
|---|---|---|---|---|---|---|
| 0 | 5 | - | {5: 1} | 1 | not full | - |
| 1 | 5 | - | {5: 2} | 1 | 0 to 1 | yes, 1 |
| 2 | 6 | 5 | {5: 1, 6: 1} | 2 | 1 to 2 | no |
| 3 | 6 | 5 | {6: 2} | 1 | 2 to 3 | yes, 2 |
| 4 | 6 | 6 | {6: 2} | 1 | 3 to 4 | yes, 3 |
| 5 | 5 | 6 | {6: 1, 5: 1} | 2 | 4 to 5 | no |

At `i = 3` the count of 5 goes 1 → 0 and the key is erased, so the map really is `{6: 2}` and its size is 1. At `i = 4` the same song comes in and goes out: its count goes up and down and `distinct` does not move. The answer is 3.

**Map or array?** The ids go up to `10^9`, so `cnt` cannot be a plain array indexed by id. There are 2 good ways:

- **A hash map** (`unordered_map` in C++, `HashMap` in Java, `dict` in Python). Simple, O(1) expected per step. In Java, remember `remove(key)` at 0 if you use `size()`.
- **Compression, then an array.** Copy the ids, sort them, remove duplicates; then replace each id by its position in that sorted list, using binary search. Now every id is a number from 0 to `m - 1`, where `m ≤ n` is the number of different songs, and `cnt` is a `vector<int>` of size `m`. This costs O(n log n) once, and then every step is a plain array access, which is faster than hashing. With an array you cannot "erase", so keep the `distinct` counter yourself.

> **Note:** In C++, `cnt[x]` on a `map` or `unordered_map` creates the key `x` with value 0 if it is not there. Even just asking `if (cnt[x] == 0)` adds a key! With `size()` as your distinct count, that is the same bug as never erasing. Use `cnt.count(x)` or `cnt.find(x)` to ask, or use a separate `distinct` counter.

**C++.**

```cpp
// a[i] already compressed to 0..m-1
vector<int> cnt(m, 0);
int distinct = 0;
long long good = 0;
for (int i = 0; i < n; i++) {
    if (cnt[a[i]] == 0) distinct++;          // song i comes in
    cnt[a[i]]++;
    if (i >= k) {
        cnt[a[i - k]]--;                     // song i - k goes out
        if (cnt[a[i - k]] == 0) distinct--;
    }
    if (i >= k - 1 && distinct == d) good++;
}
```

The compression before this loop is 4 lines: copy `a` into `ids`, `sort`, `erase(unique(...))`, and `a[i] = lower_bound(...) - ids.begin()`. The full program is in the tabs below.

**Java.**

```java
HashMap<Integer, Integer> cnt = new HashMap<>();
long good = 0;
for (int i = 0; i < n; i++) {
    cnt.merge(a[i], 1, Integer::sum);        // song i comes in
    if (i >= k) {
        int y = a[i - k];                    // song i - k goes out
        int c = cnt.get(y) - 1;
        if (c == 0) cnt.remove(y);
        else cnt.put(y, c);
    }
    if (i >= k - 1 && cnt.size() == d) good++;
}
```

Here the map's size is the distinct count, so the `remove` is not optional. `merge(a[i], 1, Integer::sum)` adds 1, or puts 1 if the key is new. Java could also compress and use an `int[]`, which avoids boxing `Integer` objects; at 2 · 10^5 songs the map is fast enough.

**Why is it correct?** After step `i`, the window holds exactly the songs at indexes `max(0, i - k + 1)` to `i`: every index was added once when `i` reached it, and removed once when `i` reached it plus `k`. So `cnt[x]` is exactly the number of times `x` plays in that range. `distinct` changes by +1 exactly when some `cnt[x]` becomes positive and by -1 exactly when one becomes 0, so it always equals the number of `x` with `cnt[x] > 0`, the number of different songs. Step 3 runs once for each `i` from `k - 1` to `n - 1`, that is once for each of the `n - k + 1` slots, and counts it exactly when it has `d` different songs.

**Exactly versus at most.** In problems where the window size is free (for example "count the subarrays with exactly `d` different values"), a classic trick is `exactly(d) = atMost(d) - atMost(d - 1)`, because "at most" windows can be counted with 2 pointers. With a fixed `k` there is no need for that: every window is visited, and we can test `== d` directly. It is worth knowing which tool belongs to which problem, so that the "at most" habit does not leak into the wrong one.

**Complexity boxes.** The brute force is O(n · k). What could be better? Each step of the slide does O(1) work (expected, with a hash map; exactly, with a compressed array), so O(n) for the slide. Compression adds an O(n log n) sort once. We cannot go below O(n), because every song must be read.

## Writing The Solution

If the 3 steps and the table are clear, the code is short. Sanity checks first:

- Is `distinct` raised only when a count goes 0 → 1, and lowered only when a count goes 1 → 0?
- If you use the map's size, is the key erased as soon as its count hits 0?
- In C++, do you avoid `cnt[x]` just to ask about `x` on a map?
- Is the removal done only when `i ≥ k`, so you never read `a[-1]`?
- Is the check in its own `if (i >= k - 1)`, so the first window at `i = k - 1` is counted?
- Is the comparison `== d`, not `<= d`?

**About the input size.** The largest tests have 2 · 10^5 songs and up to about 800 KB of input, so C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, and Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`). The output is 1 number.

**Test it against the brute force.** A stress test with `n` up to 12, ids from 1 to 4 and every legal `k` and `d` finds each wrong turn quickly. Small id ranges matter here: with ids from 1 to 1000 and `n = 12`, almost every slot is all different and the bugs hide. With ids from 1 to 4, songs leave and come back all the time, so a forgotten `remove` shows up in the first few tries. Keep `d` random too, so that "at most" and "exactly" give different counts.

**Why `k` near `n / 2` in the big tests.** The brute force costs `(n - k + 1) · k`. For `k = 10` that is only `2 · 10^6`, easily fast. For `k = 10^5` it is `10^10`. A test suite that only had small `k` would let the slow solution pass, so the large hidden tests use `k` between `6 · 10^4` and `10^5`.

[[code-tabs]]

The C++ version compresses the ids and then slides with a `vector<int>` and its own `distinct` counter. The Java version slides with a `HashMap` and uses `size()`, with `remove` at 0. The C version compresses with `qsort` and a hand-written binary search. JavaScript uses a `Map` and `delete` at 0; its ids are plain numbers, which are exact up to `10^9`.

## Testing / Reflection

Let's run the code on Sample 1. Watch the map: it changes at every step, but the number of keys changes only when a song arrives for the first time or its last copy leaves.

[[visual:exact-d-dry-run]]

The first 3 full slots have 3 different songs each. At index 6 the last 7 leaves, its key is erased and the slot from 3 to 6 has only 2 songs. Song 9 arrives at index 7 and the count is back to 3. The answer is 4.

**Time complexity:** O(n) for the slide (expected O(1) per hash map operation, or exactly O(1) per array access), plus O(n log n) once if you compress. For `n = 2 · 10^5` that is a few million simple steps, against up to `10^10` for the brute force.

**Space complexity:** O(n) for the songs and O(min(n, number of different ids)) for the counts. With compression it is 1 array of size `m`.

Interesting observations:

- **2 events move the distinct count.** 0 → 1 and 1 → 0. Every other change of a count is invisible to it.
- **Each song is touched 2 times.** Once in, once out. That is why the total work is O(n) no matter how large `k` is.
- **A map's size is only honest if dead keys are erased.** And in C++ even reading `cnt[x]` can create a dead key.
- **Compression turns a map into an array.** Same answers, smaller constant, and it works whenever all values are known in advance.
- **Fixed windows need `==`; "at most" belongs to free-size windows.**

How we tested it:

- The brute force, building a set for every slot, checked every small test.
- Sample 2, an edge test where song 4 leaves for good, and the `fade` tests (the first half and the second half use different songs) catch a map that never erases keys.
- Sample 3 and tests where `d` is above every slot's count catch "at most `d`".
- Sample 1, the `k = n` tests and Example 4 check the first window, which catches checking only when `i ≥ k`.
- Ids up to `10^9` check that nothing uses the id as an array index directly.
- 2 · 10^5 songs with `k` between `6 · 10^4` and `10^5` catch the recount of every slot.

Common mistakes:

- Never removing a key at count 0, so `size()` keeps growing.
- In C++, asking `cnt[x] == 0` on a map, which inserts `x`.
- Counting `distinct <= d` instead of `distinct == d`.
- Checking the window only when `i ≥ k`, which misses the first slot.
- Using a plain array indexed by the id itself, with ids up to `10^9`.
- Rebuilding a set for every slot, O(n · k).

Related problems in this chapter: `window-all-distinct-count` (the special case `d = k`: count the slots with no repeat), `window-most-common-changes` (the same sliding counts, but tracking the largest count instead of the number of keys) and `vowel-rich-window` (a sliding count of 1 kind of item).

Interview follow-ups:

- **What if `d` is not fixed, and you must print the distinct count of every slot?** Print `distinct` at every full window instead of comparing it. The slide is the same.
- **What if the slot length is free, and you count subarrays of any length with exactly `d` different songs?** Use 2 pointers for "at most `d`" and take `atMost(d) - atMost(d - 1)`.
- **What if there are many questions, each with its own `k` and `d`?** For each distinct `k`, slide once and build a histogram: `how many slots have j different songs`. Then each question for that `k` is 1 lookup.
- **What if songs keep being appended to the playlist, and after each new song you must answer for the latest slot only?** That is the same slide, run online: each new song is step `i`.
- **What if the ids are small, say at most 26 letters?** Use an `int[26]` directly, no map and no compression. That is the anagram-window setting of the lesson.

**Revision card:** slide 1 window; `cnt[a[i]]++` (new song if it was 0), and for `i ≥ k`, `cnt[a[i - k]]--` (song gone if it hits 0: erase or `distinct--`); for `i ≥ k - 1`, count it when `distinct == d`; O(n); never trust `size()` without erasing.

**A frequency map tells the truth about "how many different" only if a count of 0 means the key is gone: erase at 0, every time.**
