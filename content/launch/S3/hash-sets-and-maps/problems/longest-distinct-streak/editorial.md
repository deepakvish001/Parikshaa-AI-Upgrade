## Problem

**A log has `n` song ids in the order they were played. Find the longest stretch of consecutive songs in which no id appears twice. Print its length and its start position (from 1), and on a tie print the earliest start.**

```
Input:
8
4 7 2 7 9 4 1 2

Output:
5 3
```

The first stretch `4 7 2` ends when the second 7 arrives at position 4. A stretch that holds the new 7 cannot hold the old 7 at position 2, so it must start at position 3 or later. From position 3 the songs `2 7 9 4 1` are all different: 5 songs. The 4 at position 6 is a repeat of the 4 at position 1, but that old 4 is no longer in the stretch, so it does not matter. The last song, 2, repeats the 2 at position 3, and the stretch `7 9 4 1 2` from position 4 also has 5 songs. Both have length 5, and the earlier one starts at position 3. So we print `5 3`.

## Understand The Problem

Let's not jump to code. First let's be sure what is asked.

Break the statement into parts:

- **A stretch is consecutive.** We cannot skip songs. A stretch is a block `a[l..r]` of the log, from some position `l` to some position `r`.
- **No id appears twice inside the stretch.** The same id may appear many times in the whole log. It only matters whether 2 copies fall inside the same block.
- **We want the longest such stretch.** Its length is `r - l + 1`.
- **On a tie, the earliest start.** If 2 blocks have the longest length, we print the one with the smaller `l`.
- **Positions are counted from 1** in the output. In code we will count from 0 and add 1 when we print.

So the output is 2 numbers, and the tie rule makes them unique.

The shape of the solution, before we know it:

```
read n ids -> scan the log once, keeping the current block with no repeat -> remember the longest block -> print length and start
```

> **Note:** A stretch here is a **subarray**: consecutive positions. A **subsequence** may skip positions. For subsequences the answer would just be the number of different ids, which is a much easier problem. Always check which of the 2 the statement means.

### Questions about the input

- How many songs? **From 1 to 10^5.** An O(n^2) method does about 5 · 10^9 steps in the worst case. That is too slow. We want something close to O(n).
- How big are the ids? **From 1 to 10^9.** We cannot make an array of size 10^9 to mark which ids we have seen. That would need 4 GB in C++ as `int`. This is exactly the job of a hash map: it stores only the ids that really appear, at most 10^5 of them.
- Can ids repeat? **Yes**, that is the whole point. Can all ids be equal? **Yes**, and then the answer is `1 1`.
- Can all ids be different? **Yes**, and then the answer is the whole log: `n 1`.

### Questions about the output

- What do we print? **The length and the start** of the longest block.
- Is there always an answer? **Yes.** A block of 1 song never has a repeat.
- Is it unique? **Yes**, because the tie rule picks the earliest start.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at small cases by hand and see what happens.

**Example 1:** `4 7 2 7 9 4 1 2` → `5 3`.

**Why this example?** It has 2 different kinds of repeats. The second 7 repeats a song that is **inside** the current block, so the block must lose its left part. The second 4 repeats a song that is **already outside** the block, so nothing should change. A solution that treats these 2 cases the same way gives a wrong answer here. It also has a tie: 2 blocks of length 5, so the tie rule is tested.

**Example 2:** `5 3 3 8 5 1` → `4 3`.

**Why this example?** The two 3s are next to each other. Any block that holds both is broken, so the block must restart right at the second 3. Then the second 5 arrives. Its old copy is at position 1, which is now far behind the block. If we move the left end to "just after the old 5", we would move it **back** from position 3 to position 2, and the block would hold both 3s again.

**Example 3:** `6 6 6 6` → `1 1`.

**Why this example?** Every repeat is of the song just before. The longest block has length 1. The answer must not be 0, and the start must be the first song, not the last.

What do we notice?

- If a block `a[l..r]` has no repeat, every smaller block inside it also has no repeat. Removing songs cannot create a repeat.
- If a block has a repeat, every bigger block around it also has a repeat. Adding songs cannot remove one.
- So for a fixed right end `r`, there is a smallest left end `L(r)` that works. Every `l` from `L(r)` to `r` works, and every `l` below `L(r)` fails. The best block ending at `r` is `a[L(r)..r]`.
- When `r` grows by 1, `L(r)` can only stay or grow. It never goes back. Why? If `a[l..r+1]` has no repeat, then `a[l..r]` has no repeat either, so `L(r) ≤ L(r+1)`.

The last point is the key to the fast solution. But first let's build a slow one that we fully trust.

### Brute force

Try every start `i`. From `i`, walk to the right and put each id into a set. Stop when the next id is already in the set. The block `a[i..j-1]` is the longest block that starts at `i`.

```
best = 0, start = 0
for i in 0 .. n-1:
    seen = empty set
    j = i
    while j < n and a[j] not in seen:
        add a[j] to seen
        j += 1
    if j - i > best:
        best = j - i, start = i
print best, start + 1
```

Why is it correct? Every possible block starts at some `i`. For that `i`, the longest valid block is found by walking until the first repeat, because of the first observation: once a repeat appears, longer blocks from the same start also have it. Taking the maximum over all `i` gives the longest block. The test `j - i > best` uses a strict `>`, and `i` goes from small to big, so on a tie the earliest start stays.

How fast is it? When all ids are different, the walk from `i` goes to the end of the log, `n - i` steps. The total is `n + (n - 1) + ... + 1 = n(n + 1) / 2`. For `n = 10^5` that is about 5 · 10^9 set operations. Even in C++ that takes many seconds. We keep this method as our checker for small tests.

### Optimal

We saw that the best left end `L(r)` only moves forward. So we keep **2 pointers**: `left` and `right`. The current block is `a[left..right]`, and it never has a repeat. We move `right` 1 step at a time. When the new song would make a repeat, we move `left` forward just enough to remove the old copy.

How far must `left` move? The new song is `x = a[right]`. If `x` appears inside the block, the block must lose that old copy and everything before it. So `left` moves to just after the old copy of `x`. Which old copy? There can only be 1 inside the block, because the block had no repeat before `x` arrived. It is the **last** position where `x` was played.

So we need a fast answer to "where was `x` last played?". That is a **map** from id to its last position:

```
last = empty map           # id -> the last index where it was played
left = 0, best = 0, start = 0
for right in 0 .. n-1:
    x = a[right]
    p = last[x] if x is in last, else -1
    if p >= left:          # the old copy is inside the block
        left = p + 1
    last[x] = right
    if right - left + 1 > best:
        best = right - left + 1, start = left
print best, start + 1
```

Let's run it on Example 2, `5 3 3 8 5 1`, with indices from 0:

- `right = 0`, `x = 5`: not seen, `p = -1`. Save `last[5] = 0`. Block `[0..0]`, length 1. New best: 1 at index 0.
- `right = 1`, `x = 3`: not seen. Save `last[3] = 1`. Block `[0..1]`, length 2. New best: 2 at index 0.
- `right = 2`, `x = 3`: `p = 1`, and `1 >= left = 0`. The old 3 is inside, so `left = 2`. Save `last[3] = 2`. Block `[2..2]`, length 1.
- `right = 3`, `x = 8`: not seen. Block `[2..3]`, length 2. Not better than 2.
- `right = 4`, `x = 5`: `p = 0`, but `0 < left = 2`. The old 5 is behind the block, so `left` stays 2. Save `last[5] = 4`. Block `[2..4]`, length 3. New best: 3 at index 2.
- `right = 5`, `x = 1`: not seen. Block `[2..5]`, length 4. New best: 4 at index 2.

We print `4 3`. Correct.

**Why is it correct?** We prove one fact, an **invariant**: after the step for `right`, `left` equals `L(right)`, the smallest left end for which `a[left..right]` has no repeat.

- At `right = 0`, `left = 0` and the block has 1 song. `L(0) = 0`. True.
- Assume it is true for `right - 1`, so `a[left..right-1]` has no repeat and `left = L(right - 1)`. Now `x = a[right]` arrives.
  - If `x` does not appear in `a[left..right-1]`, the block `a[left..right]` still has no repeat. Could a smaller left end work? No: `L(right) ≥ L(right - 1) = left`. So `L(right) = left`, and the code keeps `left`. The code sees this case as `p < left`: either `x` was never seen (`p = -1`) or its last copy is before `left`.
  - If `x` appears in `a[left..right-1]`, it appears there exactly once, at its last position `p`, with `p ≥ left`. Every block `a[l..right]` with `l ≤ p` holds both copies, so it fails. The block `a[p+1..right]` has no repeat: it is part of `a[left..right-1]` plus `x`, and the only other `x` was at `p`. So `L(right) = p + 1`, and the code sets `left = p + 1`.

Let's also check the invariant on Example 1, `4 7 2 7 9 4 1 2`, at the 2 moments that matter. At index 3 the song is 7, last seen at index 1. The block is `[0..2]`, so 1 is inside, and `left` becomes 2. The block `[2..3]` is `2 7`. At index 5 the song is 4, last seen at index 0. The block is `[2..4]`, so 0 is outside, and `left` stays 2. The block `[2..5]` is `2 7 9 4`, and at index 6 it becomes `2 7 9 4 1`, 5 songs: the new best, at index 2. At index 7 the song is 2, last seen at index 2, which is inside. So `left` becomes 3, and the block `[3..7]` = `7 9 4 1 2` also has 5 songs. It is not strictly longer, so the best stays at index 2, which is position 3. We print `5 3`, as expected.

So at every `right`, the code looks at the best block that ends at `right`. The answer is the best of these over all `right`, and that is what `best` keeps. On a tie, the strict `>` keeps the block found first. Blocks found earlier end earlier. Can a block with the same length that ends later start earlier? No: same length and a later end means a later start. So the first block found is the one with the earliest start. The tie rule holds.

> **Note:** The check `p >= left` is the whole trick. The map remembers **every** id ever played, including ids that left the block long ago. We never delete them from the map. Instead, we compare their position with `left` to know if they still count.

**How fast is it?** `right` moves `n` times. In each step we do 1 lookup and 1 store in the map, and `left` only jumps forward, so there is no inner loop at all. That is `2n` map operations. A hash map does each in O(1) **on average**, so the whole scan is O(n) on average, about 2 · 10^5 map operations for the largest test.

Why "on average"? A hash map puts each key into a bucket by its hash. If many keys fall into the same bucket, 1 lookup can take longer. For normal inputs this almost never happens. Inputs built on purpose to break a specific hash function exist, and a later chapter shows them and how a custom hash defends against them. Our tests are normal.

**C++: `unordered_map` and reading with `find`.**

```cpp
unordered_map<int, int> last;   // id -> last index
last.reserve(2 * n);
auto it = last.find(x);
if (it != last.end() && it->second >= left) left = it->second + 1;
last[x] = right;
```

We read with `find`, not with `last[x]`. In C++, `last[x]` on a missing key **inserts** it with the value 0. That is a silent bug here: a new song would look like "last seen at index 0", and if `left` is 0, the check `0 >= 0` would be true and the block would shrink for no reason. With `find` we get `last.end()` for a missing key and nothing is inserted. Writing with `last[x] = right` is fine, because we want the key to exist after that line. `reserve(2 * n)` makes room for all keys at once, so the map does not rehash many times while it grows.

**Java: `HashMap` and `getOrDefault`.**

```java
HashMap<Integer, Integer> last = new HashMap<>(2 * n);
int p = last.getOrDefault(x, -1);   // -1: never played before
if (p >= left) left = p + 1;
last.put(x, right);
```

`getOrDefault(x, -1)` reads the value, or gives -1 if `x` is not there. It never inserts. Note that Java's `get` returns `null` for a missing key, and `int p = last.get(x);` would then throw a `NullPointerException` when Java unboxes `null`. `getOrDefault` avoids that.

Java stores `Integer` objects, not `int` values, so each entry costs some memory and time for **boxing**. For 10^5 entries this is a few megabytes and well under 100 ms, which is fine. We also give the map a starting size so it does not resize many times.

**Python: a `dict`.** `last.get(x, -1)` does the same as `getOrDefault`. A Python `dict` is a hash map, and reading with `last[x]` on a missing key would raise `KeyError`, so `get` is the safe reader.

**JavaScript: a `Map`.** Ids are at most 10^9, far below 2^53, so a `Number` holds them exactly and a `Map` with number keys works. Do not use a plain object `{}` as a map for numbers: its keys become strings, which works but is slower and easy to get wrong.

**C: no hash map.** The C reference sorts the pairs (id, position) once and gives each id its rank among the different ids: equal ids get the same rank. Ranks are from 0 to `n - 1`, so `last` becomes a plain array of size `n`. The scan is the same. The cost is O(n log n) for the sort, still fast.

### The tempting wrong turns

**Wrong turn 1: jump to `last[x] + 1` every time.** The idea "on a repeat, start after the old copy" sounds complete, so the check against `left` is easy to forget:

```cpp
auto it = last.find(x);
if (it != last.end()) left = it->second + 1;   // no check against left
```

**But this gives the wrong answer!** Look at Example 2 again. At `right = 4` the song is 5, and its old copy is at index 0. The block is `[2..4]`, so that old 5 is already outside. The wrong code sets `left = 0 + 1 = 1`. Now the block is `[1..4]` = `3 3 8 5`, which holds both 3s. Then at `right = 5` the block `[1..5]` has 5 songs, and the program prints `5 2`. The correct answer is `4 3`. On Example 1 the same bug prints `6 2`: when the second 4 arrives, `left` moves back from 2 to 1 and the block takes in both 7s.

The fix is either the check `p >= left`, or the equivalent `left = max(left, p + 1)`. Both say the same thing: `left` never moves back.

**Wrong turn 2: start again from scratch at a repeat.** Another idea: when a repeat appears, throw the whole set away, move `left` to just after the old copy, and walk `right` again from `left`, adding songs back into a new set.

This gives correct answers, because it rebuilds the right block. But it walks over the same songs again and again. Take a log that cycles through `k` different songs: `s1 s2 ... sk s1 s2 ... sk ...`. Every song after the first `k` is a repeat whose old copy is `k` places back. Each time, the code rescans about `k` songs. For `n = 10^5` and `k = 25000`, that is about 75000 repeats times 25000 songs, close to 2 · 10^9 set operations. It is too slow. The 2-pointer method never rescans: `left` jumps, and the map already knows every position.

**Wrong turn 3: clear the set and keep only the new song.** A faster-looking version of wrong turn 2 does not rescan at all: on a repeat, it empties the set and starts the block at `right`. That is quick, but it throws away songs that should stay. In `1 2 3 1 4 5`, at the second 1 it starts over at `1`, and the best block it finds is 3 songs. The real answer is `2 3 1 4 5`, 5 songs from position 2. The block should lose only what is up to the old copy, not everything.

**Wrong turn 4: an array indexed by id.** In many problems "seen" is a `bool` array indexed by value. Here ids go up to 10^9, so the array would need 10^9 cells. That does not fit in 256 MB. The hash map, or the rank trick in C, stores only the ids that appear.

> **Note:** A sliding window with a "last seen" map is a pattern you will meet often. The window's left end follows one rule: it never moves back. Whenever you write `left = something`, ask yourself if `something` can be smaller than the current `left`.

## Writing The Solution

The plan is clear, so the code is short. Sanity checks first:

- Does the map store the **last** index of each id, updated on every song?
- Is the map read without inserting (`find` or `count` in C++, `getOrDefault` in Java, `get` in Python)?
- Is `left` moved only when the old copy is inside the block (`p >= left`)?
- Is the answer replaced only on a strictly longer block, so the earliest start stays?
- Is the start printed from 1, not from 0?
- Is the input read fast? 10^5 numbers is small, but fast reading is a good habit.

[[code-tabs]]

The C++ and Java code match line by line: read the ids, 1 loop over `right`, a lookup, the check, the store, and the best update. C++ reads with a small `fread` parser and stores ids as `int`, since 10^9 fits. Java reads bytes from a `DataInputStream` and keeps a `HashMap<Integer, Integer>`. Python uses a `dict`. JavaScript uses a `Map`. C uses the rank trick described above.

> **Note:** Nothing here depends on the order in which a hash map keeps its keys. Iteration order of `unordered_map` and `HashMap` is not defined, and it can change between runs and versions. We only look keys up, so the order never matters.

## Testing / Reflection

Let's run the code on Example 2, `5 3 3 8 5 1`. Watch `left` jump at the second 3, and stay put at the second 5.

[[visual:streak-dry-run]]

The scan saves each song's index in `last`. At index 2 the song 3 was last seen at index 1, inside the block, so `left` jumps to 2. At index 4 the song 5 was last seen at index 0. That is behind `left`, so `left` stays at 2. The block grows to `3 8 5 1`, 4 songs from index 2, which is position 3. We print `4 3`.

**Time complexity:** O(n) on average. `right` moves `n` times, `left` only jumps forward, and each step does 1 map lookup and 1 map store, each O(1) on average. For `n = 10^5` that is about 2 · 10^5 map operations. The brute force needs up to about 5 · 10^9.

**Space complexity:** O(n) for the map, which holds at most 1 entry per different id.

Interesting observations:

- **Monotone left end.** The fact that `L(r)` never moves back is what turns an O(n^2) search into O(n). Many window problems have the same shape: if a window is good, every smaller window inside it is good too.
- **The map never forgets.** We do not remove ids that leave the window. A stale entry is harmless because we compare its index with `left`. This saves code and avoids bugs.
- **A hash map is a big sparse array.** We want `last[id]` for ids up to 10^9, but only 10^5 of them exist. A hash map gives array-like access for exactly those keys.
- **The tie rule came for free.** Scanning `right` from left to right with a strict `>` already keeps the earliest start. We proved it instead of adding extra code.

How we tested it:

- The brute force, which tries every start and knows nothing about windows, checked every small test.
- The samples and several edge tests have an old copy of a song behind `left`. They catch the code that jumps `left` back.
- "Backjump" tests repeat the pattern `x y y x` many times, which makes `left` move back very often in the wrong code.
- A log of 10^5 different ids makes the every-start method do about 5 · 10^9 steps, which catches it with TLE.
- Logs that cycle through 25000 or 40000 songs make the rescan method do about 2 · 10^9 or more steps, which catches it with TLE.
- Logs with 1 long block near the end check that the answer can be found late in the scan.
- All-equal logs and 1-song logs check the smallest answers, and logs with many ties check the earliest-start rule.
- Ids near 10^9 check that we never try to index an array by id.

Common mistakes:

- Moving `left` back to `last[x] + 1` when the old copy is behind the window.
- Reading `last[x]` in C++ on a missing key, which inserts a 0.
- Using `get` in Java and unboxing `null`.
- Using `>=` instead of `>` when updating the best, which keeps the latest start instead of the earliest.
- Printing the start from 0.
- Trying to use an array of size 10^9.

Related problems in this chapter: `duplicate-within-k` (a last-seen map tells if a value came back within `k` steps) and `distinct-in-windows` (a count map tracks how many different values a fixed-size window holds).

Interview follow-ups:

- **What if the stretch may hold each id at most twice?** Use a count map for the window instead of a last-seen map. When an id's count reaches 3, move `left` forward 1 song at a time, lowering counts, until that count is 2 again. `left` still never moves back, so it is still O(n) on average.
- **What if you need the longest stretch with at most `k` different ids?** Again a count map, plus a counter of how many ids have a count above 0. Move `left` forward while that counter is above `k`.
- **What if the ids are lowercase letters?** Then an array of 26 cells replaces the map. A map works too, but the array is simpler and faster.
- **What if you must print the block itself?** You already have `start` and `best`, so print `a[start..start+best-1]`.
- **What if someone builds the input to break your hash?** That is the anti-hash topic of a later chapter. For now, know that a custom hash function with a random seed defends against it.

**Revision card:** two pointers over the log; a map `last[id]` = last index; for each `right`, `p = last.get(x, -1)`, if `p >= left` then `left = p + 1`, then `last[x] = right`; update the best on a strictly longer block; `left` never moves back; O(n) on average.

**Let the right end walk, let the left end only jump forward, and let a map remember where every song was last played.**
