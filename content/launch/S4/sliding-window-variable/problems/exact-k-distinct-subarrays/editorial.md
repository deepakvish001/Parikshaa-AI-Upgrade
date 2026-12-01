## Problem

**Given a gate log of `n` pass ids `a[1..n]` and a number `k`, count the blocks (runs of 1 or more entries in a row) that have exactly `k` different ids.**

```
Input:
5 2
4 7 4 9 7

Output:
5
```

The 5 blocks with exactly 2 different visitors are `4 7`, `4 7 4`, `7 4`, `4 9` and `9 7`. The block `4 7 4` has 3 entries but only 2 visitors, because pass 4 came in 2 times. A block such as `7 4 9` has 3 visitors, so it does not count, and a single entry has only 1.

## Understand The Problem

Let's not jump to code. A clear picture of what is counted saves us from most of the wrong answers in this problem.

Break the statement into its parts:

- **The log** is a list of `n` ids. The order matters: a block is a run of entries **in a row**, not any group of entries we like.
- **A block** is fixed by where it starts and where it ends. So `l` and `r` with `l ≤ r` give 1 block, and there are `n · (n + 1) / 2` blocks in all.
- **The visitors of a block** are its **different** ids. Repeats do not add visitors. `4 7 4` has 2 visitors, not 3.
- **We count blocks**, not visitors and not ids. 2 blocks with the same ids at different places are 2 blocks.
- **Exactly `k`**: a block with fewer visitors does not count, and a block with more does not count either. This is the word that makes the problem hard, as we will see.

> **Note:** In an interview, ask "are 2 blocks with the same content but at different places counted 2 times?" and "does a repeated id count as a new visitor?". Here the answers are yes and no. One wrong guess changes every answer.

Here is the shape of the program, before we know the method:

```
read n, k and a[1..n] -> count the blocks with exactly k different ids -> print 1 number
```

### Questions about the input

- How long is the log? **From 1 to 2 · 10^5 entries.**
- How big is an id? **From 1 to 10^9.** Too big to use as an index into an array, so we need a hash map (or we must squeeze the ids first).
- Can ids repeat? **Yes,** and that is the whole point: a pass holder comes back many times.
- Can `k` be 1? **Yes.** Then we count the blocks made of 1 id only.
- Can `k` be larger than the number of different ids in the log? **Yes.** Then no block works and the answer is 0.
- Is `k ≤ n` always? **Yes.** A block of `n` entries has at most `n` visitors.

### Questions about the output

- What do we print? **1 number, the count.**
- Can it be 0? **Yes,** as in Sample 2.
- How big can it get? The count is at most the number of blocks, `n · (n + 1) / 2`. For `n = 2 · 10^5` that is `200000 · 200001 / 2 = 20000100000`, about `2 · 10^10`. It is reached when all ids are the same and `k = 1`: every block counts. An `int` holds up to `2,147,483,647`, about `2.1 · 10^9`, so **the count needs 64 bits:** `long long` in C++, `long` in Java.

Now we know exactly what to count. Let's find a way to count it fast.

## Coming Up With The Solution

Let's work some examples by hand first.

**Example 1:** Sample 1, `a = 4 7 4 9 7`, `k = 2` → `5`.

**Why this example?** It has a repeated id inside a block (`4 7 4`), a block with too many visitors (`7 4 9`), and blocks that end at every position. It is small enough to list every block on paper.

**Example 2:** `a = 8 8 2 8`, `k = 3` → `0`.

**Why this example?** The log has only 2 different ids, so the answer is 0. A solution must not crash or print something odd when nothing counts.

**Example 3:** `a = 1000000000 1000000000 3 3 3 1000000000`, `k = 1` → `10`.

**Why this example?** It has ids as large as `10^9`, so a plain array indexed by id is out. With `k = 1` the answer is the number of blocks inside runs of 1 id: `3 + 6 + 1 = 10`. It also shows that the same id in 2 runs does not join them.

**Example 4:** `a = 1 2 1 2 1 2`, `k = 2` → `15`.

**Why this example?** Every block of 2 or more entries has both ids. There are `6 · 7 / 2 = 21` blocks in all and 6 of them are single entries, so `21 - 6 = 15`. Many blocks share the same left end, which is exactly what trips the 1-window idea below.

Let's start from entry 1 and count Example 1 by hand. We fix the **right end** of the block and look at every left end:

- Right end at entry 1 (`4`): the block `4` has 1 visitor. Nothing counts.
- Right end at entry 2 (`7`): `4 7` has 2 visitors (counts), `7` has 1. **1 block.**
- Right end at entry 3 (`4`): `4 7 4` has 2 (counts), `7 4` has 2 (counts), `4` has 1. **2 blocks.**
- Right end at entry 4 (`9`): `4 7 4 9` has 3, `7 4 9` has 3, `4 9` has 2 (counts), `9` has 1. **1 block.**
- Right end at entry 5 (`7`): `4 7 4 9 7` has 3, `7 4 9 7` has 3, `4 9 7` has 3, `9 7` has 2 (counts), `7` has 1. **1 block.**

Total: `0 + 1 + 2 + 1 + 1 = 5`. It matches.

Look at the visitor counts for 1 right end as the left end moves to the right, for example right end 5: `3, 3, 3, 2, 1`. Observations:

- **Making a block shorter never adds visitors.** Dropping an entry from the left either removes a visitor or leaves the count the same. So for a fixed right end, the count of visitors goes down (or stays) as the left end moves right.
- **So the left ends with exactly `k` visitors form 1 unbroken range.** First come the left ends with more than `k`, then the ones with exactly `k`, then the ones with fewer than `k`.
- **The left ends with at most `k` visitors form a range that reaches the right end.** It is every left end from some point `left` up to `right`. Its size is simply `right - left + 1`.
- **When the right end moves right, that `left` never moves back.** Adding an entry at the right can only add visitors, so a left end that had too many visitors still has too many.

The last 2 points are the variable-size window from the lesson. They describe "at most `k`", not "exactly `k`". Keep that in mind.

**A wrong turn first.** The window idea is fresh in mind, so let's try it on "exactly `k`" directly: grow `right`, shrink `left` while the window has more than `k` ids, and when the window has exactly `k` ids, add `right - left + 1`. On Example 1 with `k = 2`:

- Right end 2: window `4 7`, 2 ids, add 2.
- Right end 3: window `4 7 4`, 2 ids, add 3.
- Right end 4: shrink to `4 9`, 2 ids, add 2.
- Right end 5: shrink to `9 7`, 2 ids, add 2.

That gives `2 + 3 + 2 + 2 = 9`. **But this gives the wrong answer!** The answer is 5. At right end 3 the window is `4 7 4`, and the code adds all 3 left ends: `4 7 4`, `7 4` and `4`. The last one, `4`, has only 1 visitor. The window knows that the **longest** block has exactly `k` visitors, but the **shorter** blocks inside it can have fewer. **Lesson: a window answers "at most" questions, because every shorter block of a good window is also good. "Exactly" is not like that, so it does not fit 1 window.**

A second quick attempt: "add 1 whenever the window has exactly `k`". On Example 1 that gives 4 (right ends 2, 3, 4, 5), and on Example 4 it gives 5 instead of 15. It misses every block that starts after `left` but still has `k` visitors, such as `7 4` in Example 1. Neither patch is right.

### Brute force

The plain way: try every left end, walk right, and keep the set of ids seen so far.

```
ans = 0
for l = 1 .. n:
    seen = empty set
    for r = l .. n:
        add a[r] to seen
        if size(seen) > k: stop this l
        if size(seen) == k: ans += 1
print ans
```

It is correct: every block `a[l..r]` is looked at once, and `seen` holds exactly its ids. The early stop is safe because a longer block never has fewer visitors.

How slow is it? The early stop helps only when the walk passes `k` ids quickly. When `k` is close to the number of different ids in the log (say 999 different ids and `k = 999`), the set never passes `k`, and every walk goes to the end. That is `n · (n + 1) / 2 ≈ 2 · 10^10` set inserts for `n = 2 · 10^5`. Our C++ version takes more than 10 seconds on such a log, against a limit of 1 second. It is still a fine checker for small tests.

Where is the waste? For each new `l`, the brute force forgets everything and rebuilds the set from scratch, even though the next block shares all but 1 entry with the last one.

### Optimal

We found that "at most `k`" fits a window well. So let's count that, and then get "exactly" from it.

**Step 1: the key identity.** Every block has some number of visitors. The blocks with at most `k` visitors are the blocks with exactly `k` plus the blocks with at most `k - 1`. So

```
exactly(k) = atMost(k) - atMost(k - 1)
```

On Example 1, `atMost(2) = 10` and `atMost(1) = 5`, so `exactly(2) = 10 - 5 = 5`. On Example 4, `atMost(2) = 21` (every block) and `atMost(1) = 6` (the single entries), so `21 - 6 = 15`.

**Step 2: `atMost(lim)` with a window.** For each right end, find the smallest `left` such that `a[left..right]` has at most `lim` different ids. Then every left end from `left` to `right` is good, which is `right - left + 1` blocks. Add that up over all right ends.

To know the number of different ids in the window, keep a **count map**: id → how many times it is in the window. When an id's count drops to 0, **erase it**. Then the size of the map is exactly the number of visitors in the window.

```
atMost(lim):
    cnt = empty map, left = 0, total = 0
    for right = 0 .. n - 1:
        cnt[a[right]] += 1
        while size(cnt) > lim:
            cnt[a[left]] -= 1
            if cnt[a[left]] == 0: erase a[left]
            left += 1
        total += right - left + 1
    return total
```

Let's run `atMost(2)` on Example 1 (positions from 0 now, as in the code):

| right | a[right] | window after shrinking | visitors | right - left + 1 | total |
|---|---|---|---|---|---|
| 0 | 4 | `4` | 1 | 1 | 1 |
| 1 | 7 | `4 7` | 2 | 2 | 3 |
| 2 | 4 | `4 7 4` | 2 | 3 | 6 |
| 3 | 9 | `4 9` | 2 | 2 | 8 |
| 4 | 7 | `9 7` | 2 | 2 | 10 |

At `right = 3`, the 9 makes 3 visitors. We drop `a[0] = 4` (its count goes from 2 to 1, so 4 stays in the map and we still have 3 visitors), then drop `a[1] = 7` (its count goes to 0, we erase it, 2 visitors). Now `left = 2`.

And `atMost(1)`: every window shrinks back to 1 entry, because neighbouring entries in this log always differ. So it adds 1 at each right end: total 5. The answer is `10 - 5 = 5`.

**What about `k = 1`?** Then we need `atMost(0)`. The loop adds `a[right]`, the map has 1 id, which is more than 0, so the window shrinks until it is empty: `left = right + 1`. It adds `right - left + 1 = 0` every time. So `atMost(0) = 0` with no special case. Good to check, because a window that becomes empty is exactly where off-by-one bugs live.

> **Note:** Erase an id when its count reaches 0. If you only lower the count and leave the key in the map, the size of the map counts ids that already left the window, and the window shrinks far too much. In C++ that is `cnt.erase(x)`, in Java `cnt.remove(x)`, in Python `del cnt[x]`.

**Why is it fast?** Each entry enters the window once (when `right` reaches it) and leaves at most once (when `left` passes it). `left` never moves back. So 1 call of `atMost` does at most `2n` map steps, and we make 2 calls: `O(n)` in all, about `8 · 10^5` map steps for `n = 2 · 10^5`.

**Why is it correct?** For a fixed right end, the good left ends of `atMost` are exactly `left..right`: the shrinking loop stops at the first `left` with at most `lim` visitors, and every larger `left` gives a shorter block, which never has more visitors. Every block is counted once, at its own right end. And the identity holds block by block: a block with exactly `k` visitors is counted in `atMost(k)` and not in `atMost(k - 1)`; a block with fewer is counted in both and cancels; a block with more is counted in neither.

**C++.**

```cpp
long long atMost(const vector<int>& a, int lim) {
    unordered_map<int, int> cnt;
    long long total = 0;
    int left = 0;
    for (int right = 0; right < (int)a.size(); right++) {
        cnt[a[right]]++;
        while ((int)cnt.size() > lim) {
            if (--cnt[a[left]] == 0) cnt.erase(a[left]);
            left++;
        }
        total += right - left + 1;
    }
    return total;
}
// answer: atMost(a, k) - atMost(a, k - 1)
```

The bound check sits in the `while` that moves `left`, as the lesson says. `cnt.size()` is unsigned, so we cast it to `int` before comparing it with `lim`; with `lim = 0` both sides are plain numbers and nothing surprising happens.

**Java.**

```java
static long atMost(int[] a, int lim) {
    HashMap<Integer, Integer> cnt = new HashMap<>();
    long total = 0;
    int left = 0;
    for (int right = 0; right < a.length; right++) {
        cnt.merge(a[right], 1, Integer::sum);
        while (cnt.size() > lim) {
            if (cnt.merge(a[left], -1, Integer::sum) == 0) cnt.remove(a[left]);
            left++;
        }
        total += right - left + 1;
    }
    return total;
}
// answer: atMost(a, k) - atMost(a, k - 1)
```

`merge(x, -1, Integer::sum)` returns the new count, so 1 line lowers it and tells us whether it hit 0. The ids go up to `10^9`, so an `int[]` indexed by id is not possible here; the map is the simple choice.

**Complexity boxes.** The brute force is `O(n^2)`. Could sorting help? No: sorting destroys the order, and blocks depend on the order. Binary search on the left end for each right end would give `O(n log n)` with some extra structure, but the window already gives `O(n)`, because `left` only moves forward. We cannot do better than `O(n)`, since we must read every id.

**Another way, 1 pass with 2 left ends.** For a fixed right end, the left ends with exactly `k` visitors are the ones from `leftK` (the first with at most `k`) up to just before `leftK1` (the first with at most `k - 1`). So the count for that right end is `leftK1 - leftK`, and we can keep both pointers in 1 loop with 2 maps. It does the same work as 2 calls; the 2-call form is easier to get right, so we use it.

## Writing The Solution

The code is short once the identity is clear. Sanity checks first:

- Does `atMost` erase an id whose count drops to 0, so that the map size is the number of visitors?
- Is the shrinking a `while`, not an `if`? 1 new id can force several old entries out.
- Is `right - left + 1` added for every right end, even when the window is empty (it adds 0 then)?
- Is the answer `atMost(k) - atMost(k - 1)`, not `atMost(k)` alone?
- Are `total` and the answer 64-bit?
- Is the map fresh for each call? Reusing the map from the first call breaks the second.

**About the input size.** A log of `2 · 10^5` ids needs fast input: `ios::sync_with_stdio(false)` and `cin.tie(nullptr)` in C++, and the small `In` class (a `BufferedReader` with a `StringTokenizer`) in Java. The output is 1 number, so printing is no concern.

**What the overflow looks like.** In the test where all `2 · 10^5` ids are the same and `k = 1`, the answer is `20000100000`. A Java solution that keeps the counts in `int` prints `-1474736480` instead: the true value minus a multiple of `2^32`. Nothing crashes and nothing warns. That is why the counts are `long` from the start.

**Test it against the brute force.** Before trusting the identity, write a small loop: make random logs with `n` up to 10 and ids from 1 to 4, run the fast solution and the brute force on each, and stop at the first difference. Small logs make a failing case easy to read by hand. Such a loop finds the 1-window mistake in a few tries, because almost every random log has a short block with fewer than `k` visitors inside a longer good one. It finds a missing erase at once too. It will not find the `int` overflow, because small logs have small counts; that needs a large test on purpose, which is why the hidden tests have one.

[[code-tabs]]

The C++, Java and Python code follow the same steps: read, call `atMost` 2 times, print the difference. The C version cannot use a ready hash map, so it first squeezes the ids: it sorts a copy, removes repeats, and replaces each id by its position in the sorted list with a binary search. After that the ids are `0..m-1` and a plain count array with a `distinct` counter does the job of the map. JavaScript uses a `Map`; its numbers hold every whole number up to about `9 · 10^15` exactly, and our counts stay below `2.1 · 10^10`.

## Testing / Reflection

Let's run the code on Sample 1 and watch both calls. The first call counts the blocks with at most 2 visitors, the second those with at most 1.

[[visual:exact-k-visitors-dry-run]]

The first call adds 1, 2, 3, 2, 2 (total 10), the second adds 1 at every entry (total 5), and `10 - 5 = 5` is printed.

**Time complexity:** each call of `atMost` moves `right` `n` times and `left` at most `n` times, with `O(1)` average map work per move, so `O(n)` per call and `O(n)` in all. For `n = 2 · 10^5` that is under `10^6` map steps, against about `2 · 10^10` for the brute force.

**Space complexity:** `O(n)` for the ids and the map (the map holds at most `lim + 1` ids at a time).

Interesting observations:

- **"At most" is a window, "exactly" is a difference of 2 windows.** This trick works for any count where shrinking a good block keeps it good: different values, odd numbers, distinct letters.
- **The map size is the visitor count only if you erase at 0.** That 1 line is the difference between right and wrong.
- **`atMost(0)` is 0 by itself.** The window empties, and `right - left + 1` becomes 0.
- **The count is quadratic in `n`.** Any problem that counts blocks needs 64 bits once `n` passes about `65,000`.
- **Each call is independent.** `atMost(k)` and `atMost(k - 1)` walk the same log with different limits, so their windows sit in different places. In Example 1 at the last entry, the first window is `9 7` and the second is only `7`. The gap between their left ends is the number of blocks with exactly `k` ids that end there.
- **The order of ids matters, their values do not.** Only "same or different" is used, so the ids could be squeezed to `0..m-1` without changing the answer.

How we tested it:

- The brute force checked every small test: random logs from 3 to 20 different ids, runs of equal ids, and logs where 2 ids take turns.
- Logs with `k` larger than the number of different ids check the answer 0.
- A log of `n` different ids with `k = n` checks that only the whole log counts.
- Logs with long runs and logs where every block has both ids catch adding `right - left + 1` whenever the window has `k` ids.
- Every sample catches printing `atMost(k)` alone.
- A log of `2 · 10^5` equal ids with `k = 1`, and 2 ids with `k = 2`, push the answer to about `2 · 10^10` and catch an `int` count.
- Logs of `2 · 10^5` entries with 999 different ids and `k` near 999 make every walk of the brute force reach the end, which catches the `O(n^2)` solution.

Common mistakes:

- Printing `atMost(k)` and forgetting to subtract `atMost(k - 1)`.
- Trying 1 window for "exactly" and adding `right - left + 1` when it has `k` ids.
- Lowering a count to 0 but not erasing the id, so the map size is too big.
- Using `if` instead of `while` for the shrinking step.
- Keeping the count in `int`.
- Using an array indexed by id when ids reach `10^9`.

Related problems in this chapter: `count-k-odd-subarrays` (the same "at most minus at most" trick, counting odd numbers instead of different ids), `longest-k-distinct-letters` (the longest window with at most `k` different letters, the `atMost` window without the counting) and `subarrays-at-most-k-repeats` (counting blocks with an "at most" rule on how often a value repeats).

Interview follow-ups:

- **What if we want blocks with at least `k` visitors?** That is all blocks minus `atMost(k - 1)`: `n · (n + 1) / 2 - atMost(k - 1)`.
- **What if we want blocks with between `k1` and `k2` visitors?** `atMost(k2) - atMost(k1 - 1)`. The same trick, with 2 other limits.
- **What if the log is a stream and we cannot store it?** The 1-pass version with 2 left ends needs the old entries to shrink, so store them in a queue; the memory is still `O(n)` in the worst case.
- **What if an adversary picks ids to slow down the hash map?** Squeeze the ids first by sorting (as the C code does), then use a count array. That is `O(n log n)` and has no bad cases.
- **What if we want the longest block with exactly `k` visitors?** Then 1 window works: the longest block ending at `right` with at most `k` visitors is `a[left..right]`; check if it has exactly `k`.

**Revision card:** `exactly(k) = atMost(k) - atMost(k - 1)`; `atMost`: grow `right`, shrink `left` while the map has more than `lim` ids, erase at 0, add `right - left + 1`; `O(n)`; 64-bit counts; never 1 window for "exactly".

**When a count says "exactly", count "at most" 2 times and subtract: a window can only promise that shorter blocks stay good.**
