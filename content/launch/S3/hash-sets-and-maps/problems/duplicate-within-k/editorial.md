## Problem

**Given `n` scanned pass numbers and a distance `k`, find the first scan `j` whose pass was also scanned at some `i` with `j − i ≤ k`; print YES and the pair, or NO.**

```
Input:
8 2
42 17 63 42 17 17 63 8

Output:
YES
5 6
```

Pass 42 comes at scans 1 and 4, but they are 3 scans apart, more than `k = 2`. Pass 17 at scans 2 and 5 is also 3 apart. Then pass 17 comes again at scan 6, only 1 scan after scan 5. That is the first close repeat, so the answer is the pair 5 6.

## Understand The Problem

Let's not jump to code. Let's read the statement slowly and make every word exact.

Break the statement into parts:

- **A pair is 2 scans `i < j` of the same pass.** Scans are numbered from 1 in the order they happened.
- **"Close" means `j − i ≤ k`.** A distance of exactly `k` counts. A distance of `k + 1` does not.
- **We want the pair with the smallest `j`.** That is the first moment, while the scans come in, when the guard could shout "this pass was just used!".
- **If no close pair exists, the answer is NO.**
- **Pass numbers go up to 10^6, and there are up to 10^5 scans.** Most passes may be scanned only once.

One question is still open: if several `i` work for the smallest `j`, which `i` do we print? Let's prove that this never happens. Say the smallest `j` had 2 partners `i1 < i2 < j`, both of the same pass and both with `j − i ≤ k`. Then `i1` and `i2` are also 2 scans of the same pass, and `i2 − i1 < j − i1 ≤ k`. So `(i1, i2)` is a close pair that ends at `i2`, earlier than `j`. That contradicts "`j` is the smallest". So for the smallest `j` there is exactly 1 partner `i`, and the answer is unique.

The shape of the solution, before we know it:

```
read the scans in order -> for each scan, ask a question about the past -> stop at the first YES
```

> **Note:** When a problem says "the first moment when something happens", walk the input in order and stop as soon as it happens. You do not need to find every pair and then pick the best one.

### Questions about the input

- How many scans? **From 1 to 10^5.**
- How big is `k`? **From 1 to `n`.** With `k = n` any repeat at all is close.
- How big is a pass number? **From 1 to 10^6.** That fits in an `int`. We only compare pass numbers and subtract scan indexes, which are at most 10^5, so nothing overflows.

### Questions about the output

- **YES** on 1 line and then `i j` on the next line, or **NO** alone.
- `i` and `j` are scan numbers starting from 1.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand.

**Example 1:** `n = 8`, `k = 2`, scans `42 17 63 42 17 17 63 8` → `YES`, `5 6`.

**Why this example?** It has repeats that are too far apart (42 and 17, both 3 scans apart) before the first close one. A program that says YES for any repeat, without checking the distance, prints the wrong pair here.

**Example 2:** `n = 7`, `k = 3`, scans `5 9 1 2 5 8 5` → `YES`, `5 7`.

**Why this example?** Pass 5 comes 3 times: at scans 1, 5 and 7. Scans 1 and 5 are 4 apart, too far. Scans 5 and 7 are 2 apart, close. To see this, we must compare scan 7 with scan 5, the **most recent** copy, not with scan 1, the first copy. This example decides which index we remember.

**Example 3:** `n = 6`, `k = 2`, scans `3 1 4 3 1 4` → `NO`.

**Why this example?** Every pass repeats, and every repeat is exactly 3 scans apart, which is `k + 1`. So the answer is NO. With `k = 3` the answer would be YES, `1 4`, because a distance of exactly `k` counts. This example catches `<` written in place of `≤`.

What did we do by hand in Example 2? At each scan we asked: "When did I last see this pass?" At scan 5, the last 5 was at scan 1: 4 apart, too far. Then we updated our memory: the last 5 is now at scan 5. At scan 7, the last 5 was at scan 5: 2 apart, close. Stop.

Observations:

- For scan `j`, the only earlier copy that matters is the **nearest** one, the most recent scan of the same pass.
- Why? Every other earlier copy is further away. If the nearest copy is more than `k` away, all of them are. If any copy is within `k`, the nearest one is too, because its distance is the smallest.
- So for each pass we only need to remember 1 number: the index of its last scan. That is a hash map from pass number to last index.
- After checking scan `j`, we store `j` as the new last index of its pass, so the next scan of that pass compares with `j`.

### Brute force

Let's first write something we are sure is correct. Walk `j` from left to right. For each `j`, check every earlier `i`. The first `j` that has a close partner is the answer.

```
for j = 1 to n:
    for i = 1 to j - 1:
        if pass[i] == pass[j] and j - i <= k:
            print YES, i, j
            stop
print NO
```

This is clearly correct; it tries every pair in order of `j`. But it is slow. When no pass repeats, it tries every pair: about n^2 / 2 = 5 · 10^9 checks for `n = 10^5`.

A smarter-looking version only looks back `k` scans: for each `j`, check `i = j − 1, j − 2, …` down to `j − k`. Pairs further back cannot be close anyway. That is correct too, and much faster when `k` is small. But it costs about `n · k` checks, and `k` can be as big as `n`. With `n = k = 10^5` and no repeats, that is again about 5 · 10^9 checks. We measured it: even in C++ it takes several seconds, and the limit is 1 second. Time Limit Exceeded.

So we want to answer "when did I last see this pass?" in O(1), not by walking back.

A tempting shortcut is to remember where each pass was seen **first**, and to compare every later scan with that index. It needs only 1 store per pass, which feels simple. Let's try it on Example 2. Pass 5 is first seen at scan 1. At scan 5: 5 − 1 = 4 > 3, not close. At scan 7: 7 − 1 = 6 > 3, not close. The program prints NO. **But this gives the wrong answer!** Scans 5 and 7 are 2 apart, which is close. The first copy is the **furthest** copy, the worst one to compare with. Once a pass has been seen far in the past, a program that keeps the first index never notices its later close repeats.

### Optimal

Keep a hash map `last` from pass number to the index of its most recent scan.

```
last = empty map
for j = 0 to n - 1:
    v = pass[j]
    if v is in last and j - last[v] <= k:
        print YES, last[v] + 1, j + 1
        stop
    last[v] = j                  # this scan is now the most recent one
print NO
```

The index `j` is 0-based in the code, so we add 1 to both indexes when we print. The check comes **before** the update: we compare with the previous scan of the pass, and only then make the current scan the new "last".

Why is the first YES the right answer? The loop visits `j` in increasing order. At each `j`, `last[v]` is exactly the nearest earlier scan of the same pass, because every scan of `v` overwrote it. By the observation above, `j` has a close partner if and only if that nearest scan is within `k`. So the loop stops at the smallest `j` with a close partner. And we proved earlier that this `j` has only 1 partner, which is the nearest one, the one we print.

Each scan does 1 lookup and 1 store in a hash map, O(1) on average. So the whole loop is O(n) on average.

Now each language, because the dangerous part here is the lookup of a pass that was never seen.

**C++: `unordered_map<int, int>`.** Look up with `find`, and store with `[]`:

```cpp
auto it = last.find(a[j]);
if (it != last.end() && j - it->second <= k) { /* found */ }
last[a[j]] = j;
```

> **Note:** In C++, writing `if (j - last[a[j]] <= k)` without checking first is a real bug, not just a style issue. For a pass never seen before, `last[a[j]]` inserts the key with value 0 and returns 0. Then `j − 0 ≤ k` is true for every `j ≤ k`, and the program reports a pair with scan 1 that does not exist. Use `find` (or `count`) to ask "was it seen?" before you read the value.

**Java: `HashMap<Integer, Integer>`.** `last.get(v)` returns `null` for a pass never seen. So read it into an `Integer`, not an `int`:

```java
Integer prev = last.get(a[j]);
if (prev != null && j - prev <= k) { /* found */ }
last.put(a[j], j);
```

`int prev = last.get(v)` would unbox `null` and throw a `NullPointerException` on the 1st new pass. Another common form is `last.getOrDefault(v, -1)` with −1 meaning "never seen". That works only if you test `prev != -1` first.

> **Note:** A sentinel like −1 is still a number. Without the `prev != -1` check, `j − (−1) = j + 1`, which is at most `k` for small `j`, so a pass seen for the 1st time would look like a close repeat. Whatever "not found" value you choose, test for it before you use it in arithmetic.

**`put` overwrites, `putIfAbsent` does not.** In Java, `last.put(v, j)` replaces the old index, which is what we need. `last.putIfAbsent(v, j)` keeps the old one, and that is exactly the first-seen bug from above. In C++ the same pair is `last[v] = j` (overwrites) and `last.emplace(v, j)` or `last.insert({v, j})` (keep the old value when the key exists).

**Python and JavaScript.** Python: `if v in last and j - last[v] <= k`, then `last[v] = j`. The `in` test comes first, so `last[v]` is only read when it exists. JavaScript: `const prev = last.get(v)` gives `undefined` when missing, so test `prev !== undefined`. Do not test with `if (prev)`, because a pass last seen at index 0 has `prev = 0`, which is false in JavaScript.

**C.** Pass numbers are at most 10^6, so the C reference uses a plain array `last[0..10^6]` instead of a hash map. It stores `index + 1`, so that 0 can mean "never seen". This is fast and simple, and it works only because the keys are small. With pass numbers up to 10^9 you would need a real hash map.

Let's check the plan on Example 3, `k = 2`. Scans 0, 1, 2 store 3, 1, 4. At `j = 3`, pass 3 was last at 0: 3 − 0 = 3 > 2, so store 3. At `j = 4`, pass 1 was last at 1: 3 > 2. At `j = 5`, pass 4 was last at 2: 3 > 2. The loop ends: NO. Correct.

And on Example 2, `k = 3`, where the first-seen idea failed. Scans 0 to 3 store 5 → 0, 9 → 1, 1 → 2 and 2 → 3. At `j = 4`, pass 5 was last at 0: 4 − 0 = 4 > 3, not close, so we overwrite 5 → 4. This overwrite is the whole difference. At `j = 5`, pass 8 is new: store 8 → 5. At `j = 6`, pass 5 was last at 4: 6 − 4 = 2 ≤ 3. We print YES and 5 7. The first-seen program compared scan 7 with scan 1 and missed it; we compare with scan 5 and catch it.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Do we check `last` **before** we store the current scan?
- Do we store the **current** index every time, overwriting the old one?
- Is "never seen" tested before the subtraction?
- Is the distance test `j − i ≤ k`, with `≤`?
- Do we print 1-based indexes, the earlier scan first?
- Do we stop at the first YES?

[[code-tabs]]

The C++ and Java code have the same 3 parts: read, walk with the map, print. In C++ the reader takes the whole input with 1 `fread` and pulls numbers out of the buffer. `last.reserve(2 * n + 16)` makes enough buckets up front, so the map does not rehash as it grows. In Java a `DataInputStream` reads the numbers byte by byte, and the `HashMap` gets an initial capacity for the same reason. The output is at most 2 short lines, so a single `printf` or `print` is enough.

> **Note:** The map can hold up to `n` keys here, 1 per different pass. That is fine: 10^5 entries is a few megabytes. If memory were tight, you could also erase passes that are more than `k` scans old, because they can never be close again. That turns the map into a window of the last `k` scans.

## Testing / Reflection

Let's run the code on Example 1 and watch `last`. We stop at every store and at the moment we find the pair.

[[visual:within-k-dry-run]]

`j = 0, 1, 2` store 42 → 0, 17 → 1 and 63 → 2. At `j = 3`, pass 42 was last at 0. The distance is 3, more than 2, so we overwrite: 42 → 3. At `j = 4`, pass 17 was last at 1, again 3 apart, so 17 → 4. At `j = 5`, pass 17 was last at 4. The distance is 1, at most 2. We print YES and the pair 5 6, and stop. The last 2 scans are never read.

**Time complexity:** O(n) on average. Each scan does 1 hash lookup and 1 store, each O(1) on average. Reading the input is O(n).

**Space complexity:** O(n) for the map in the worst case, when every pass is different. The C version uses a fixed array of 10^6 + 1 entries instead.

Interesting observations:

- **"Nearest" beats "first".** When you ask about the past, decide which copy matters, and keep exactly that one. Here it is the most recent, so we overwrite.
- **A map of last positions is a time machine with 1 slot per key.** It answers "when did I last see this?" in O(1).
- **"Not found" needs its own test.** `find`, `null`, `undefined` or a sentinel: test it before you compute with the value.

How we tested it:

- The brute force, which tries every pair, checked every small test.
- Tests where a pass comes 3 or more times, far apart and then close, catch the first-seen index.
- Tests with `n = k = 10^5` and no close repeat catch the look-back of `k` scans.
- Tests where every repeat is exactly `k + 1` apart catch `<` in place of `≤`, and tests with a repeat exactly `k` apart catch the opposite.
- Tests with `k = 1`, a single scan, and all passes different cover the edges.

Common mistakes:

- Remembering the first index of a pass instead of the last.
- Reading `last[v]` in C++ before checking that `v` was seen.
- Unboxing a `null` into `int` in Java.
- Comparing with `<` instead of `≤`.
- Printing 0-based indexes, or the pair in the wrong order.

Related problems in this chapter: `mithai-box-flavours` (a window of `k` with a map of counts) and `first-repeat-ticket` (the first repeat at any distance, with a set).

Interview follow-ups:

- **What if we want the smallest distance between 2 equal passes, over the whole list?** Use the same map, never stop early, and keep the minimum of `j − last[v]`.
- **What if we must count all close pairs?** Then the nearest copy is not enough: every copy within `k` makes a pair. Slide a window of the last `k` scans with a map of counts (as in `mithai-box-flavours`), and before adding scan `j`, add `count[pass[j]]` to the total.
- **What if we keep only a set of the last `k` passes?** That also works: before scan `j`, the set holds the passes of scans `j − k` to `j − 1`. If `pass[j]` is in it, there is a close repeat. Then add `pass[j]` and remove `pass[j − k]`. The set never needs counts, because if a pass were in the window 2 times, we would already have stopped.
- **What if "close" also means the pass numbers differ by at most `t`, not only equal?** A hash map cannot answer "is there a value near `x`?". An ordered set (C++ `set`, Java `TreeSet`) of the last `k` values can, with `lower_bound`. That comes in a later chapter.
- **What if the scans never end, like a live gate?** The same loop works on a stream: it reads 1 scan, checks, stores, and never needs the old scans again.

**Revision card:** first close repeat = 1 pass with a hash map pass → last index: for scan `j`, if the pass was seen and `j − last ≤ k`, print `last + 1, j + 1`; else overwrite `last = j`; O(n) on average. Never keep the first index, never read `m[key]` before checking it exists, never compare with `<`.

**To ask "did this happen recently?", remember only the most recent time, and overwrite it every time it happens again.**
