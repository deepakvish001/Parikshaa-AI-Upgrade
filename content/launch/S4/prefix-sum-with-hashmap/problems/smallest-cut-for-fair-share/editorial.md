## Problem

**Given the notes `a[1..n]` a stall took on `n` days and the number of partners `p`, give away the notes of 1 stretch of consecutive days so that the notes left over are divisible by `p`. Print the length of the shortest such stretch, `0` if the total is already divisible, and `-1` if only the whole array (or nothing) would work.**

```
Input:
6 7
5 8 5 3 8 1

Output:
2
```

The total is `5 + 8 + 5 + 3 + 8 + 1 = 30`, and `30 = 4 · 7 + 2`. Giving away days 5 to 6 removes `8 + 1 = 9` notes and leaves `21 = 3 · 7`, so each of the 7 partners gets 3 notes. No single day works, so the answer is 2.

## Understand The Problem

Let's not jump to code. A quick read says "shortest subarray", and the hand reaches for a sliding window. Let's first say exactly what is asked, piece by piece.

- **The total `T`.** `T = a[1] + ... + a[n]`, the notes from all days.
- **The cut.** We remove 1 stretch `a[l..r]` with sum `s`. What is left is `T - s`.
- **The goal.** `T - s` must be divisible by `p`. Among all stretches that do this, we want the **shortest**, and we print only its length.
- **2 special rules.** If `T` is already divisible by `p`, we remove nothing and print `0`. Otherwise the stretch is not empty, and it **may not be all `n` days**. If no shorter stretch works, we print `-1`.

The last rule is easy to miss. Removing all `n` days always leaves 0 notes, and 0 is divisible by every `p`, so without the rule the answer would never be `-1`. The partners say no: a share of nothing is not a share.

> **Note:** In an interview, ask about the corner rules before you design anything: "Can I remove nothing? Can I remove everything? What do I print if nothing works?" Each answer changes 1 line of code, and a wrong guess fails a whole group of tests.

The shape of the solution, before we know it:

```
read n, p and a[1..n] -> need = T mod p -> if need == 0 print 0
-> one pass over the days with a map -> print the best length or -1
```

### Questions about the input

- How many days? **From 1 to 2 · 10^5.**
- How many partners? **From 1 to 10^9.** With `p = 1` every total is divisible, so the answer is always 0.
- How big is a day? **From 1 to 10^9 notes.** Every day is positive. There are no zeros and no negative values.
- Can `p` be larger than the total? **Yes.** Then a stretch works only if it holds exactly `T` notes, which is the whole array, so the answer is `-1` (unless `T` is divisible, which cannot happen when `0 < T < p`).

### Questions about the output

- What exactly is printed? **1 number: a length from 1 to `n - 1`, or `0`, or `-1`.** Never the days themselves.
- If 2 stretches of the shortest length both work? **Print the length once.** It is the same number.
- How big can the sums get? The total is at most `2 · 10^5 · 10^9 = 2 · 10^14`. **That needs 64 bits:** `long long` in C++, `long` in Java. Even 3 days of `10^9` notes pass `2^31 - 1 = 2,147,483,647`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few inputs by hand.

**Example 1:** `n = 6`, `p = 7`, `a = 5 8 5 3 8 1` → `2`.

**Why this example?** It has an answer of 2, not 1, so we have to look at stretches longer than 1 day. It also hides a trap: 2 different stretches work (days 2 to 4 and days 5 to 6), and a careless method finds only the longer one. We will come back to it.

**Example 2:** `n = 3`, `p = 5`, `a = 4 4 4` → `-1`.

**Why this example?** The total is 12, remainder 2. 1 day removes 4, 2 days remove 8 (remainder 3). Only all 3 days remove 12, and that is not allowed. It tests the "not the whole array" rule.

**Example 3:** `n = 4`, `p = 10`, `a = 25 30 15 30` → `0`.

**Why this example?** The total 100 is already divisible. Nothing is removed, and the answer is 0, not 1. A solution that always removes something gets it wrong.

**Example 4:** `n = 5`, `p = 4`, `a = 4 4 4 4 1` → `1`.

**Why this example?** The total is 17, remainder 1, and the last day alone holds 1 note. The cut sits at the very end of the array, and it is a single day.

Let's start from day 1 and solve Example 1 by hand, the plain way. `T = 30`, and `30 mod 7 = 2`. Removing `s` notes leaves `30 - s`, and we need that divisible by 7.

Length 1, one day at a time:

- Day 1: `30 - 5 = 25`, and `25 mod 7 = 4`. No.
- Day 2: `30 - 8 = 22`, `22 mod 7 = 1`. No.
- Day 3: `30 - 5 = 25`. No.
- Day 4: `30 - 3 = 27`, `27 mod 7 = 6`. No.
- Day 5: `30 - 8 = 22`. No.
- Day 6: `30 - 1 = 29`, `29 mod 7 = 1`. No.

Length 2:

- Days 1 to 2: `30 - 13 = 17`. No.
- Days 2 to 3: `30 - 13 = 17`. No.
- Days 3 to 4: `30 - 8 = 22`. No.
- Days 4 to 5: `30 - 11 = 19`. No.
- Days 5 to 6: `30 - 9 = 21 = 3 · 7`. **Yes.** The answer is 2.

Look at which stretches worked and which did not. Day 2 holds 8 notes and fails; days 5 to 6 hold 9 notes and work. The stretch that worked has `9 mod 7 = 2`, the same remainder as the total. That is no accident.

Observations:

- **Only remainders matter.** `T - s` is divisible by `p` exactly when `s mod p = T mod p`. Call `need = T mod p`. A stretch works when its sum leaves remainder `need`.
- **A stretch sum is a difference of prefixes.** With `pre[0] = 0` and `pre[j] = a[1] + ... + a[j]`, the days `l + 1` to `r` hold `pre[r] - pre[l]` notes.
- **So the condition is about 2 prefix remainders.** `(pre[r] - pre[l]) mod p = need` means `pre[l] mod p = (pre[r] - need) mod p`. For a fixed end `r`, we need an earlier prefix with 1 known remainder.
- **For the shortest stretch ending at `r`, the start must be as late as possible.** Length is `r - l`, so we want the largest such `l`.
- **The whole array is the only stretch of length `n`.** So "not the whole array" is the same as "length less than `n`".

**A wrong turn first.** The task says "shortest stretch", and the last chapters trained a reflex: shortest stretch means a sliding window. Grow the right end, shrink the left end while the window is "good", record the length. But what does "good" mean here? A window is good when its sum leaves remainder `need`. Try Example 1: the window days 1 to 1 has remainder 5; add day 2, remainder `13 mod 7 = 6`; add day 3, remainder 4. Should we shrink? Shrinking can move the remainder up or down, and so can growing. **But this gives the wrong answer!** A sliding window needs a rule like "adding a day only makes the sum bigger, so once it is too big, move the left end". Remainders wrap around: 6 plus 3 is 2. There is no "too big", and the window cannot decide when to shrink. **Lesson: a sliding window needs a condition that only gets worse as the window grows. Divisibility is not such a condition. When the test is "sum equals something" or "sum mod p equals something", use prefix sums and look up the partner prefix.**

**A second wrong turn.** We just read a lesson on prefix sums with a hash map, and the longest-stretch problems there store the **first** index of each prefix value. Copy that here: `first[remainder]`, the first prefix length with it. In Example 1 the prefix remainders are `0, 5, 6, 4, 0, 1, 2` for `j = 0..6`. At `j = 6`, the remainder is 2 and we need an earlier remainder `(2 - 2) mod 7 = 0`. The first prefix with remainder 0 is `j = 0`, so the cut is days 1 to 6: length 6, the whole array, not allowed. At `j = 4` we find days 2 to 4, length 3. So this prints 3. **But this gives the wrong answer!** The answer is 2: prefix `j = 4` also has remainder 0, and it is later, so the cut days 5 to 6 is shorter. **Lesson: for the longest stretch, keep the first occurrence; for the shortest stretch, keep the last. Ask "do I want the start early or late?" before you write the map update.**

### Brute force

The plain way tries every stretch, as we did by hand:

```
T = sum of a
if T mod p == 0: print 0 and stop
best = -1
for l = 1 .. n:
    s = 0
    for r = l .. n:
        s += a[r]
        if r - l + 1 < n and (T - s) mod p == 0:
            best = min(best, r - l + 1)   (or r - l + 1 if best is -1)
print best
```

It is clearly correct: it looks at every non-empty stretch, skips the whole array, and keeps the shortest one that works. The running sum `s` makes each stretch cost O(1), and `T` and `s` are 64-bit.

How slow is it? There are `n(n + 1) / 2` stretches. For `n = 2 · 10^5` that is about `2 · 10^10` checks, and each check has a 64-bit modulo. In C++ that takes far more than a minute against a 1 second limit. Even at `n = 8 · 10^4` it is `3.2 · 10^9` checks, more than 10 seconds on our machine. It is a fine checker for small tests.

Where is the waste? For a fixed end `r`, the brute force tries every start `l`, but the condition says exactly which remainder `pre[l]` must have. If we could look that remainder up, each end would cost O(1).

### Optimal

Walk the days once, keep the running prefix remainder, and keep a map from each remainder to the **last** prefix length that had it.

**Step 1.** Compute `T` in 64 bits and `need = T mod p`. If `need = 0`, print `0`.

**Step 2.** Start the map with `last[0] = 0`: the empty prefix, before day 1, has sum 0. This entry lets a cut start at day 1.

**Step 3.** For `j = 1..n`:

- `pre = (pre + a[j]) mod p`, the remainder of `a[1] + ... + a[j]`.
- `want = (pre - need) mod p`, the remainder an earlier prefix must have.
- If `want` is in the map, the cut days `last[want] + 1` to `j` works, with length `j - last[want]`. Keep the smallest length.
- Then store `last[pre] = j`. This overwrites an older prefix with the same remainder, which is exactly what we want: a later start gives a shorter cut.

**Step 4.** If the best length is `n` (or nothing was found, which we also store as `n`), print `-1`. Otherwise print the best length.

Why does a best of `n` mean the whole array? A length of `n` needs `j = n` and `last[want] = 0`, so the cut is days 1 to `n`. Every other cut is shorter. Starting `best` at `n` handles both "nothing found" and "only the whole array" with 1 comparison at the end.

Let's walk Example 1. `T = 30`, `need = 2`.

| j | a[j] | pre | want = (pre - 2) mod 7 | last[want] | cut | best |
|---|---|---|---|---|---|---|
| 0 | - | 0 | - | - | - | 6 |
| 1 | 5 | 5 | 3 | none | - | 6 |
| 2 | 8 | 6 | 4 | none | - | 6 |
| 3 | 5 | 4 | 2 | none | - | 6 |
| 4 | 3 | 0 | 5 | 1 | days 2 to 4, length 3 | 3 |
| 5 | 8 | 1 | 6 | 2 | days 3 to 5, length 3 | 3 |
| 6 | 1 | 2 | 0 | 4 | days 5 to 6, length 2 | 2 |

At `j = 4`, before the update, the map holds `0 → 0`, `5 → 1`, `6 → 2`, `4 → 3`. After it, `last[0] = 4`, overwriting `0 → 0`. That overwrite is what makes row `j = 6` find prefix 4 instead of prefix 0, and so the cut of length 2 instead of 6. The answer is 2, as by hand.

Check each cut: days 2 to 4 hold `8 + 5 + 3 = 16`, and `30 - 16 = 14 = 2 · 7`. Days 3 to 5 hold `5 + 3 + 8 = 16` too. Days 5 to 6 hold 9, and `30 - 9 = 21`. All 3 leave a multiple of 7.

Now Example 2, `a = 4 4 4`, `p = 5`. `T = 12`, `need = 2`. The prefix remainders are `0, 4, 3, 2`. At `j = 1`, want `(4 - 2) mod 5 = 2`: not in the map. At `j = 2`, want 1: no. At `j = 3`, want 0: `last[0] = 0`, length 3 = `n`. So `best` stays `n` and we print `-1`. The whole array was found, and the final check threw it away, as it should.

**The safe mod.** `want = (pre - need) mod p` can be negative before the mod: in Example 1 at `j = 4`, `pre - need = 0 - 2 = -2`. In Python, `-2 % 7` is 5. In C++ and Java, `-2 % 7` is `-2`, a key that is never in the map. Write it as `((pre - need) % p + p) % p` in C++, or `Math.floorMod(pre - need, p)` in Java. Both give 5.

> **Note:** The map stores remainders, and a remainder is always between 0 and `p - 1`. So there are at most `min(n + 1, p)` keys. With `p = 7` the map never holds more than 7 entries, however long the mela runs.

**C++.**

```cpp
long long need = total % p;
if (need == 0) { cout << 0 << '\n'; return 0; }
unordered_map<long long, int> last;
last[0] = 0;
long long pre = 0;
int best = n;
for (int j = 1; j <= n; j++) {
    pre = (pre + a[j - 1]) % p;
    long long want = ((pre - need) % p + p) % p;
    auto it = last.find(want);
    if (it != last.end() && j - it->second < best) best = j - it->second;
    last[pre] = j;
}
cout << (best < n ? best : -1) << '\n';
```

`total` is a `long long` sum of all days. `pre` stays below `p`, and `pre + a[j - 1]` is below `2 · 10^9`, which still fits in `long long` with room to spare. `last.find` does not insert a key; `last[want]` would insert a 0 for a missing key and break the logic, so use `find` for the lookup.

**Java.**

```java
long need = total % p;
if (need == 0) { System.out.println(0); return; }
HashMap<Long, Integer> last = new HashMap<>();
last.put(0L, 0);
long pre = 0;
int best = n;
for (int j = 1; j <= n; j++) {
    pre = (pre + a[j - 1]) % p;
    long want = Math.floorMod(pre - need, p);
    Integer at = last.get(want);
    if (at != null && j - at < best) best = j - at;
    last.put(pre, j);
}
System.out.println(best < n ? best : -1);
```

The key type is `Long`, so the first entry is `0L`, not `0`. A `HashMap<Long, Integer>` with `put(0, 0)` does not compile, and `get(0)` with an `int` would look for an `Integer` key and find nothing. `get` returns `null` for a missing key, which is why `at` is an `Integer`, not an `int`.

**Why is it correct?** Fix the end `j` of a cut. The cut days `l + 1` to `j` works exactly when `pre[l] mod p = want`. Among all such `l < j`, the shortest cut uses the largest `l`. When we reach `j`, the map holds, for each remainder, the largest prefix length below `j` with it, because every earlier prefix was stored and later ones overwrite earlier ones. So for each end we find the best start, and the minimum over all ends is the shortest cut. The cut of length `n` is the whole array, which is not allowed, so the final check turns it into `-1`.

**Complexity boxes.** The brute force is O(n²). What could be better? Sorting would destroy the order of the days, and a cut must be consecutive. Binary search needs something monotone, and remainders are not. O(n) means 1 pass with O(1) work per day, and a hash map lookup gives exactly that. We cannot do better than O(n), because every day can change the answer and must be read.

## Writing The Solution

If the table above is clear, the code is short. Sanity checks first:

- Is `T` computed in 64 bits before taking `mod p`?
- Is the `need = 0` case handled first, with an output of `0`?
- Does the map start with remainder 0 at length 0?
- Is the lookup done **before** storing the current prefix? (With `need > 0` the current prefix can never be its own partner, but the habit matters in the other problems of this chapter.)
- Does the update overwrite, so the map keeps the **last** length?
- Is `want` computed with a safe mod in C++ and Java?
- Is a best length of `n` printed as `-1`?

**About the input size.** The largest tests have 2 · 10^5 days, or 8 · 10^4 days with 10-digit values, close to 900 KB of input. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, and Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`). The output is 1 number, so printing is no concern.

**About the hash map.** At most 2 · 10^5 + 1 keys are ever stored. In C++, `last.reserve(2 * n + 2)` avoids rehashing while the map grows. In Java a boxed `HashMap<Long, Integer>` is slower than a plain array, but 2 · 10^5 operations take well under 100 ms. An array indexed by remainder is not possible here, because `p` can be 10^9.

[[code-tabs]]

The C++ and Java code match step by step: read, sum in 64 bits, handle `need = 0`, 1 loop with lookup then store, and the final `-1` check. The C version has no built-in map, so it uses a small open-addressing table: an array of keys, a hash of the key picks a slot, and a full slot moves on to the next one. JavaScript uses a `Map`. Its numbers are 64-bit floats, exact for whole numbers up to about 9 · 10^15, and our total is at most 2 · 10^14, so plain numbers are safe; JavaScript's `%` is negative for a negative left side too, so it also needs the safe mod.

## Testing / Reflection

Let's run the code on Sample 1. Watch the remainder of each prefix, the remainder it looks for, and the map that keeps only the last prefix of each remainder.

[[visual:fair-share-cut-dry-run]]

The prefix remainders are 5, 6, 4, 0, 1, 2. Day 4 finds the cut days 2 to 4, and day 6 finds the shorter cut days 5 to 6, because the map remembers prefix 4, not prefix 0, for remainder 0.

**Time complexity:** O(n): 1 pass, with an O(1) average map lookup and store per day. For `n = 2 · 10^5` that is about `4 · 10^5` map operations, against about `2 · 10^10` checks for the brute force.

**Space complexity:** O(min(n, p)) for the map, plus O(n) if the values are stored. The values could even be read on the fly, after a first pass for the total, but reading them into an array is simpler.

Interesting observations:

- **"Divisible after removing" turns into "equal remainder".** `T - s ≡ 0 (mod p)` is the same as `s ≡ T (mod p)`. Most "make it divisible" tasks start with this 1 line.
- **First or last depends on the question.** Longest wants the earliest start, shortest wants the latest. The map is the same; only the update rule changes.
- **The empty prefix is a real prefix.** `last[0] = 0` is what lets the cut start at day 1. Without it, Example 4 still works, but a cut like days 1 to 2 would be missed.
- **The whole array always "works".** Removing everything leaves 0. That is why the rule against it exists, and why it shows up as a length of exactly `n`.
- **Remainders are small keys.** The map has at most `p` keys, so for small `p` it stays tiny.

How we tested it:

- The brute force, trying every stretch, checked every small test.
- Sample 1 and an edge test with a repeated remainder catch keeping the first prefix.
- Sample 2, tests with `p` larger than the total, and tests where only the first and last days carry a remainder catch printing `n` instead of `-1`.
- Many tests have `pre < need` at some day, which catches a negative `%` in C++.
- Tests with values near 10^9 make the total pass 2^31 - 1, which catches an `int` total in Java.
- 2 · 10^5 days, with answers of `-1` or about `n / 2`, catch the O(n²) search.

Common mistakes:

- A sliding window: remainders wrap around, so the window has no rule for when to shrink.
- Storing the first prefix of each remainder, which finds longer cuts.
- `(pre - need) % p` without the `+ p` fix in C++, Java or JavaScript.
- Keeping `T` or the running prefix in a 32-bit `int`.
- Printing `n` when only the whole array works, or printing `1` when the total is already divisible.
- Looking up `last[want]` with `operator[]` in C++, which inserts a 0 for a missing key and invents a cut.

Related problems in this chapter: `stretches-divisible-by-k` (count the stretches whose sum is divisible, with the same remainder map but storing counts), `longest-divisible-stretch` (the longest such stretch, which keeps the first occurrence instead of the last) and `first-stretch-hitting-k` (another problem where the map must keep the last index of each prefix).

Interview follow-ups:

- **What if the partners give away some first days and some last days instead of a middle stretch?** Then the kept part is 1 stretch in the middle, and its sum must be divisible by `p`. Giving away as few days as possible means keeping the longest such stretch, which is the longest-divisible-stretch problem: the same map, but keeping the first prefix of each remainder.
- **What if they want to give away as few notes as possible, not as few days?** Then the length is not the measure, and the shortest cut may not be the cheapest. You need, for each end, the remembered prefix with the largest prefix sum among those with the right remainder; since the values are positive, that is still the last one, so the same map works and you compare sums instead of lengths.
- **What if the values can be negative or 0?** The remainder logic does not change, as long as every mod is safe. The 0 days make ties more common, which does not affect the length.
- **What if there are many questions, each with a different `p`?** Each `p` needs its own pass, so `q` questions cost O(n · q). There is no shared map across different moduli.
- **What if you must print the stretch itself?** Store, with the best length, the start `last[want] + 1` and the end `j`.

**Revision card:** `need = T mod p`; for each prefix `j`, look up `(pre - need) mod p` in a map of the **last** prefix length of each remainder, started with `{0: 0}`; the best `j - last` is the answer; `0` if `need = 0`; `-1` if the best is `n`; O(n); 64-bit total and a safe mod.

**When a stretch must make a total divisible, turn it into "the stretch has the same remainder as the total", and let the map remember the prefix that gives the shortest stretch: the last one.**
