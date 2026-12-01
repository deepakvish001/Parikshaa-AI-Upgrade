## Problem

**Given readings `a[1..n]`, a gap `k` and a tolerance `t`, find the smallest `j` such that some earlier `i` has `j - i ≤ k` and `|a[i] - a[j]| ≤ t`. For that `j`, print the largest such `i` together with `j`. If no such pair exists, print `-1`.**

```
Input:
7 3 3
2 9 -5 15 -1 8 17

Output:
4 7
```

Reading 7 is 17 and reading 4 is 15. They are `7 - 4 = 3` minutes apart, which is allowed because `k = 3`, and they differ by `2`, which is allowed because `t = 3`. No pair that ends before reading 7 passes both tests.

## Understand The Problem

An echo needs **2 conditions at once**: close in time and close in value. Most wrong answers check only 1 of them, so let's look at each.

- **Close in time:** `j - i ≤ k`. Reading `j` may only pair with the `k` readings just before it: `j - 1`, `j - 2`, ..., `j - k`. Think of a window of width `k` that slides to the right with `j`.
- **Close in value:** `|a[i] - a[j]| ≤ t`. The 2 readings do not have to be equal; they may differ by up to `t`. With `t = 0` they must be equal.

Sample 1, in a table:

| j | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| a[j] | 2 | 9 | -5 | 15 | -1 | 8 | 17 |

Look at readings 1 and 5: `2` and `-1` differ by `3`, so they are close in value. But `5 - 1 = 4` is more than `k = 3`, so they are **not** an echo. Readings 2 and 6, `9` and `8`, have the same problem: close in value, 4 minutes apart. The first true echo is `(4, 7)`.

**Which echo do we print?** There may be many. The rule fixes 1: first the smallest `j`, the echo that is complete earliest in time, and then, for that `j`, the largest `i`, the earlier reading nearest to it. Sample 2 shows why the second part is needed: reading 3 (`10`) is close to both reading 1 (`7`) and reading 2 (`13`), so `j = 3` has 2 partners, and we print `2 3`.

> **Note:** A rule like "smallest `j`, then largest `i`" is not decoration. It makes the output unique, so a plain exact checker can judge it. When an interviewer says "return any such pair", ask whether any pair is fine; here it is not, and the order of the loops decides which pair you find.

The shape of the solution, before we know it:

```
read n, k, t and a[1..n] -> walk j = 1..n, keeping the last k readings in a fast lookup -> stop at the first echo -> print "i j" or -1
```

### Questions about the input

- How many readings? **From 1 to 2 · 10^5.** With 1 reading there is no pair.
- How big is `k`? **From 1 to `n`.** With `k = n` every earlier reading is in the window.
- How big is `t`? **From 0 to 10^9.** `t = 0` means "equal".
- How big is a reading? **From -10^9 to 10^9.** Negative readings are normal here, and they matter a lot for the solution.
- Can readings repeat? **Yes.** 2 equal readings within `k` minutes are always an echo.

### Questions about the output

- How many lines? **Exactly 1:** either `i j` or `-1`.
- Is `i < j`? **Yes,** always, and both are 1-based positions.
- Do the values fit in `int`? A reading fits in `int`, and so does `t + 1 ≤ 10^9 + 1`. A difference `a[i] - a[j]` can reach `2 · 10^9`, which is just below `2,147,483,647`. It fits, but only just, so we keep readings in 64-bit anyway: `long long` in C++ and `long` in Java. It costs nothing and removes the worry.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few cases by hand first.

**Example 1:** Sample 1, `k = 3`, `t = 3`, readings `2 9 -5 15 -1 8 17` → `4 7`.

**Why this example?** It has 2 traps before the real answer. The pairs `(1, 5)` and `(2, 6)` are close in value but 1 minute too far apart. A solution that forgets the time window prints `1 5`. It also has negative readings, which will matter once we put readings into buckets.

**Example 2:** Sample 2, `k = 2`, `t = 3`, readings `7 13 10` → `2 3`.

**Why this example?** Reading 3 has 2 partners, 1 below it in value and 1 above it. The answer must pick the later one. A solution that stops at the first partner it happens to look at may print `1 3`.

**Example 3:** Sample 3, `k = 1`, `t = 0`, readings `4 6 4 6 4` → `-1`.

**Why this example?** Equal values exist, but never side by side. With `k = 1` only neighbours count, so there is no echo, and the output is `-1`.

**Example 4:** `k = 1`, `t = 4`, readings `-3 3` → `-1`.

**Why this example?** The 2 readings differ by `6`, more than `4`. It looks harmless, but it breaks a very common bucket bug, as we will see.

Let's walk Example 1 from reading 1, the slow and honest way. For each `j` we look back at the readings in the window, from the nearest one.

- `j = 1`: nothing before it.
- `j = 2` (`9`): look at reading 1 (`2`). Difference `7`. No.
- `j = 3` (`-5`): readings 2 (`9`, difference `14`) and 1 (`2`, difference `7`). No.
- `j = 4` (`15`): readings 3, 2, 1 with differences `20`, `6`, `13`. No.
- `j = 5` (`-1`): the window is readings 4, 3, 2 (reading 1 is 4 minutes back, outside). Differences `16`, `4`, `10`. No. Reading 1 would give `3`, but it does not count.
- `j = 6` (`8`): readings 5, 4, 3 give `9`, `7`, `13`. No. Reading 2 (`9`, difference `1`) is outside the window.
- `j = 7` (`17`): reading 6 (`8`, difference `9`), reading 5 (`-1`, difference `18`), then reading 4 (`15`, difference `2`). **Yes.** Print `4 7`.

Observations:

- **We scan `j` from left to right and stop at the first hit.** That gives the smallest `j` for free.
- **For a fixed `j`, we want the latest partner.** Scanning back from `j - 1` gives it for free, because the first hit is the largest `i`.
- **Only the last `k` readings matter.** A reading more than `k` back cannot pair with `j`, and it cannot pair with any later reading either, because later readings are even further from it in time. So once a reading leaves the window, it is gone for good.
- **Before the first echo, the window is "clean".** No 2 readings inside the window are close to each other. If 2 were, the later of them would have been an earlier `j` with an echo, and we would have stopped already. This fact will make the fast solution simple.

**A wrong turn first.** The chapter just taught "a set answers *is it there?*". So the first idea is a hash set of the readings in the window: insert `a[j]`, remove `a[j - k]` when it leaves, and for each `j` ask "is a value within `t` of `a[j]` in the set?". **But a hash set can only answer "is this exact value there?".** To ask about a whole range `a[j] - t .. a[j] + t`, we would have to ask `2t + 1` separate questions, and `t` can be `10^9`. That is hopeless. **Lesson: a hash set finds exact keys. To use it for "close", we must make close values share a key.** That is what buckets do.

**A second wrong turn.** Sorting looks tempting: sort the readings and close values sit next to each other. But sorting destroys the time order, and we need `j - i ≤ k`. We could sort `(value, index)` pairs and look at neighbours, but then finding the *first* `j` needs more work. A balanced tree (`std::set` or `TreeSet`) of the window works in O(n log k), and it is a fine answer. But this chapter is about hashing, and there is an O(n) way.

### Brute force

Do exactly what we did by hand.

```
for j = 1 .. n:
    for i = j - 1 down to max(1, j - k):
        if |a[i] - a[j]| <= t:
            print i, j and stop
print -1
```

It is clearly correct. The outer loop finds the smallest `j`, and because the inner loop goes down from `j - 1`, its first hit is the largest `i`.

How slow is it? When there is no early echo, each `j` looks at up to `k` readings: about `n · k` steps. With `n = 1.35 · 10^5` and `k` close to `10^5` it is about `9 · 10^9` comparisons, and the C++ version runs for more than 6 seconds against a 1 second limit. When echoes come early the brute force stops early too, so a test only hurts it when there is no echo for a long time, which is exactly the kind of test we include.

Where is the waste? For each `j`, we compare `a[j]` with every reading in the window, although almost all of them are far away in value. We want to jump straight to the few readings that could be close.

### Optimal

**Buckets.** Cut the number line into pieces of width `w = t + 1`:

- bucket `0` holds the values `0 .. t`,
- bucket `1` holds `t + 1 .. 2t + 1`,
- bucket `-1` holds `-(t + 1) .. -1`, and so on.

The bucket of a value `x` is `x` divided by `w`, **rounded down**: `b(x) = floor(x / w)`.

2 facts make buckets useful:

1. **Same bucket ⇒ close.** 2 values in 1 bucket differ by at most `w - 1 = t`. So 2 readings in the same bucket are always close in value.
2. **2 or more buckets apart ⇒ far.** If `b(x) ≤ b(y) - 2`, a whole bucket of width `t + 1` lies between them, so `y - x ≥ t + 2 > t`.

So for a reading `a[j]` in bucket `b`, a close partner can only be in bucket `b - 1`, `b` or `b + 1`. In the neighbour buckets it may or may not be close, so we check the real difference there.

**What does each bucket hold?** Here the clean window helps. Before the first echo, 2 readings of the window never share a bucket, because by fact 1 they would be an echo. So each bucket holds **at most 1 reading of the window**. We store, for each bucket id, just 1 index: the latest reading that fell into it. That is a hash map `last: bucket id → index`.

We do not even need to delete old readings. If `last[nb]` points to a reading more than `k` back, the check `j - i ≤ k` rejects it. And if a bucket's latest reading is too old, every earlier reading in that bucket is older still. So "latest index per bucket plus a window check" is all we need.

**The loop:**

```
w = t + 1
for j = 1 .. n:
    b = floor(a[j] / w)
    best = 0
    for nb in b - 1, b, b + 1:
        i = last[nb] (if present)
        if j - i <= k and |a[i] - a[j]| <= t and i > best: best = i
    if best > 0: print best, j and stop
    last[b] = j
print -1
```

Up to 3 candidates can be valid at once (1 in each bucket), as Sample 2 shows: `7` is in bucket `1` and `13` in bucket `3`, and `10` in bucket `2` is close to both. We take the largest index.

Let's walk Example 1 with `w = 4`:

| j | a[j] | b = floor(a[j] / 4) | candidates checked | result |
|---|---|---|---|---|
| 1 | 2 | 0 | none | `last[0] = 1` |
| 2 | 9 | 2 | none | `last[2] = 2` |
| 3 | -5 | -2 | none | `last[-2] = 3` |
| 4 | 15 | 3 | bucket 2: index 2, value 9, difference 6 | `last[3] = 4` |
| 5 | -1 | -1 | bucket -2: index 3, difference 4; bucket 0: index 1, 4 back | `last[-1] = 5` |
| 6 | 8 | 2 | bucket 2: index 2, 4 back; bucket 3: index 4, difference 7 | `last[2] = 6` |
| 7 | 17 | 4 | bucket 3: index 4, 3 back, difference 2 | **echo `4 7`** |

Row 5 shows the window at work: reading 1 sits in a neighbour bucket and is close in value, but it is 4 minutes back. Row 6 shows the latest-index rule: bucket 2 still points to reading 2 when `j = 6` arrives; it is too old, and then `last[2]` becomes 6.

**Rounding down matters.** Look at `-1` in row 5. `floor(-1 / 4) = -1`. In C++ and Java, `-1 / 4` is `0`, because their integer division **rounds toward 0**. Then `-1` would join bucket `0`, the bucket of `0 .. 3`, and bucket `0` would secretly hold `-3 .. 3`: 7 values, wider than `w`. Fact 1 breaks. Example 4 shows the damage: `-3` and `3` both land in "bucket 0", and a solution that trusts "same bucket ⇒ close" prints `1 2`, though they differ by `6 > 4`.

The fix:

- **Python:** `a // w` already rounds down.
- **Java:** `Math.floorDiv(a, w)`.
- **C++:** `b = a / w; if (a % w < 0) b--;`, because `a % w` is negative exactly when `a` is negative and not a multiple of `w`.
- **JavaScript:** `Math.floor(a / w)`.

Let's also run Example 2 and Example 4 through the correct code.

Example 2, `k = 2`, `t = 3`, so `w = 4`. Reading 1 (`7`) goes to bucket `1`, reading 2 (`13`) to bucket `3`; they are 2 buckets apart, so reading 2 does not even look at reading 1. Reading 3 (`10`) is in bucket `2`. Bucket `1` gives index 1, 2 back, difference 3: valid. Bucket `2` is empty. Bucket `3` gives index 2, 1 back, difference 3: valid, and larger. So `best = 2` and we print `2 3`. If the loop stopped at the first valid candidate, it would print `1 3`.

Example 4, `k = 1`, `t = 4`, so `w = 5`. Reading 1 (`-3`) goes to bucket `floor(-3 / 5) = -1`. Reading 2 (`3`) is in bucket `0`, and bucket `-1` is its neighbour, so we check the real difference: `6 > 4`. No echo, and the answer is `-1`.

**Another correct way, for comparison.** Keep the window in a balanced search tree (`std::multiset` in C++, `TreeMap` with counts in Java). For each `j`, find the smallest value `≥ a[j] - t` with `lower_bound`; if it exists and is `≤ a[j] + t`, there is a partner. Then insert `a[j]` and erase `a[j - k]`. That is O(n log k) and needs no rounding care. It also finds partners easily for counting questions. But to get the largest `i` among several partners, the tree must store indexes too. The buckets give us all of this with plain hashing, which is the point of this chapter.

> **Note:** Every time you divide a value that can be negative, ask how your language rounds. C, C++ and Java round toward 0; Python rounds down. The two agree only for non-negative values. Bucket ids, `x mod m` for negative `x`, and grid cells for negative coordinates all hit this.

**C++.**

```cpp
long long w = t + 1;
unordered_map<long long, int> last;   // bucket id -> latest index in it
for (int j = 1; j <= n; j++) {
    long long b = a[j] / w;
    if (a[j] % w < 0) b--;            // round down
    int best = 0;
    for (long long nb = b - 1; nb <= b + 1; nb++) {
        auto it = last.find(nb);
        if (it == last.end()) continue;
        int i = it->second;
        if (j - i <= k && llabs(a[i] - a[j]) <= t && i > best) best = i;
    }
    if (best > 0) { /* answer: best j */ break; }
    last[b] = j;
}
```

We use `last.find` and not `last[nb]`, because `operator[]` would insert an empty entry for every missing neighbour, 2 extra entries per reading.

**Java.**

```java
long w = t + 1;
HashMap<Long, Integer> last = new HashMap<>();   // bucket id -> latest index in it
for (int j = 1; j <= n; j++) {
    long b = Math.floorDiv(a[j], w);             // round down
    int best = 0;
    for (long nb = b - 1; nb <= b + 1; nb++) {
        Integer got = last.get(nb);
        if (got == null) continue;
        int i = got;
        if (j - i <= k && Math.abs(a[i] - a[j]) <= t && i > best) best = i;
    }
    if (best > 0) { /* answer: best j */ break; }
    last.put(b, j);
}
```

`last.get(nb)` returns `null` for a missing key, so we keep it as an `Integer` first. Writing `int i = last.get(nb);` would throw a `NullPointerException` on the first missing bucket.

**Why is it correct?** Take the first `j` that has a partner. All readings before `j` were processed without finding an echo, so inside the window the buckets hold at most 1 reading each, and `last` points to that reading whenever it is in the window. A partner `i` of `j` is in bucket `b - 1`, `b` or `b + 1` (fact 2), and it is the reading `last` points to there. We check all 3, so we see every partner and take the largest. For every earlier `j` there was no partner, so we never stop too early. And we never print a false pair, because we check both conditions on the real values.

**Complexity boxes.** The brute force is O(n · k). A balanced tree of the window gives O(n log k): look up the smallest value `≥ a[j] - t`. Buckets give O(n) on average, because each reading does 3 map lookups and 1 insert. We cannot beat O(n), since we must read all `n` readings.

## Writing The Solution

The plan is set; here are the checks before you trust the code:

- Is the bucket width `t + 1`, not `t`? With width `t`, `t = 0` would divide by 0.
- Is the bucket id rounded **down** for negative readings?
- Do you check `j - i ≤ k` with `≤`, not `<`?
- Do you check the real difference in **all 3** buckets? (In bucket `b` it is always true before the first echo, but checking costs nothing and protects you.)
- Do you take the **largest** valid `i`, not the first one found?
- Do you insert `a[j]` into `last` only **after** checking it, so a reading never pairs with itself?
- Do you stop at the first `j` with a partner?

**About the input size.** A large test has up to 2 · 10^5 readings on 1 line, close to 900 KB. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, and Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`). The output is 1 line, so printing is free.

**About the hash map.** `unordered_map` and `HashMap` are O(1) per operation on average. Reserving space up front (`last.reserve(2 * n + 1)` in C++, `new HashMap<>(4 * n + 4)` in Java) avoids repeated rehashing. In Java the keys are boxed `Long` objects; with `n ≤ 2 · 10^5` that is well within the limits.

**Stress test it.** Write the brute force, generate small random inputs (`n ≤ 10`, readings in `-10 .. 10`, `t` in `0 .. 5`), and compare. Make sure the generator produces negative readings, or the rounding bug will hide for ever. Make sure it produces cases with no echo too, or the window check is never tested.

[[code-tabs]]

The C++ and Java programs follow the same steps: read, compute `w`, then 1 loop over `j` with 3 lookups. The C version has no built-in hash map, so it carries a small open-addressing table: an array of keys and values whose size is a power of 2, at least 4 times `n`; a key is mixed by a multiplication and then the next free slot is used. The JavaScript version uses a `Map` with number keys; every bucket id stays below `2^53` in size, so the numbers are exact.

## Testing / Reflection

Let's run the code on Sample 1 and watch the buckets fill until the echo appears.

[[visual:echo-buckets-dry-run]]

The buckets get readings 1 to 6. Readings 5 and 6 each find a close value in a neighbour bucket, but 4 minutes back, so the window rejects them. Reading 7 finds reading 4 in bucket 3, 3 minutes back with a difference of 2, and the answer is `4 7`.

**Time complexity:** O(n) on average: each reading costs 3 lookups and 1 insert in the hash map. For `n = 2 · 10^5` that is under 10^6 map operations, against about `9 · 10^9` comparisons for the brute force in the worst tests.

**Space complexity:** O(n) for the readings and up to `n` entries in the map. A version that deletes the reading leaving the window keeps the map at most `k` entries.

Interesting observations:

- **Buckets turn "close" into "equal key".** A hash map cannot search a range, but it can find the 3 buckets that cover the range around `a[j]`.
- **The first-echo rule keeps buckets tiny.** Each bucket holds at most 1 reading of the window, because 2 would already be an echo. That is why 1 index per bucket is enough.
- **Old entries need no deletion.** A stale index fails `j - i ≤ k`, and a newer reading in the same bucket overwrites it.
- **The width is `t + 1`, not `t`.** Width `t + 1` makes "same bucket" mean "difference at most `t`" exactly, and it also makes `t = 0` work: each value is its own bucket.
- **Negative values need rounding down.** It is the same issue as `% m` of a negative number, and it breaks programs silently.

How we tested it:

- The brute force checked every small test.
- A test with `-3` and `3`, `t = 4`, catches C++ division rounding toward 0, and random tests with mixed signs catch it again.
- Tests where a close value sits exactly `k + 1` back catch a missing window check, and tests where the only echo is exactly `k` back catch `<` in place of `≤`.
- Sample 2 and an edge test with partners in 2 different buckets check that the largest `i` is printed.
- Readings at `10^9` and `-10^9` with `t = 10^9` check the largest difference.
- Tests with `1.35 · 10^5` readings, `k` close to `10^5` and no echo until the end make the O(n · k) scan run for seconds.

Common mistakes:

- Rounding the bucket id toward 0 for negative readings.
- Using width `t` (and dividing by 0 when `t = 0`).
- Forgetting the window check, or writing `j - i < k`.
- Trusting the neighbour buckets without checking the real difference.
- Printing the first partner found instead of the largest `i`.
- Inserting `a[j]` before checking, so it finds itself.

Related problems in this chapter: `run-after-one-new-card` (a set of values and the gaps between runs), `first-revisit-on-walk` (stop at the first time a state is seen again) and `distinct-value-pairs-target` (a set answering "is the partner value there?").

Interview follow-ups:

- **What if you must count all echoes, not find the first?** Buckets no longer hold just 1 reading. Use a sorted structure of the window (or a Fenwick tree over compressed values) and count the values in `a[j] - t .. a[j] + t`: O(n log n).
- **What if `t` is huge but `k` is tiny?** Then the brute force O(n · k) is the simplest choice. Always compare the 2 limits before choosing.
- **What if readings arrive as a stream and memory is tight?** Delete `a[j - k]` from its bucket when it leaves the window; the map never holds more than `k` entries.
- **What if "close" means `|i - j| ≤ k` in a 2D grid, or a distance in 2D?** Buckets work in 2D too: cells of side `t + 1`, keyed by the pair of cell ids, and you check the 9 cells around a point.
- **Why not just sort?** Sorting loses the time order. It works for "is any pair close in value?" without the window, but not for "close in time and value".

**Revision card:** bucket id `floor(a / (t + 1))`; same bucket ⇒ close, 2+ apart ⇒ far; before the first echo each bucket has ≤ 1 reading in the window; map bucket → latest index; check `b - 1, b, b + 1` with `j - i ≤ k` and the real difference; O(n).

**When a hash map must answer "is there something close?", give close values the same key: cut the line into buckets of width `t + 1`, and look only at your bucket and its 2 neighbours.**
