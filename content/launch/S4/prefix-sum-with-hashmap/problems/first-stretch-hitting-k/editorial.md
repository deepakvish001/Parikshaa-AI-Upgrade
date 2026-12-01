## Problem

**Given `n` daily changes `a[1..n]` (some negative) and a target `k`, find the stretch of days in a row with total exactly `k` that ends first. If several end on that day, take the shortest. Print its `l` and `r`, or `-1`.**

```
Input:
7 4
2 -2 3 -1 2 3 1

Output:
3 5
```

No stretch that ends on days 1 to 4 has total 4. On day 5 two stretches do: days 1 to 5 (`2 - 2 + 3 - 1 + 2 = 4`) and days 3 to 5 (`3 - 1 + 2 = 4`). Both end on day 5, the earliest possible end, and the shorter one is days 3 to 5. So we print `3 5`.

## Understand The Problem

Let's not jump to code. Let's first pin down which stretch the statement wants, because there are two rules and their order matters.

A **stretch** is days `l` to `r` with `l ≤ r`. Its total is `a[l] + ... + a[r]`. Among all stretches with total exactly `k`:

- **Rule 1: the smallest `r` wins.** Meena reads the notebook day by day and stops at the first day on which some stretch with total `k` ends.
- **Rule 2: on that day, the largest `l` wins.** That is the shortest stretch ending on day `r`.

The order matters. Rule 1 is applied first, over all stretches. A very short stretch that ends later never beats a long one that ends earlier. In the example, if day 7 alone were worth 4, it would still lose to days 3 to 5, because 5 comes before 7.

Now the details that decide the output:

- **Values can be negative.** Meena takes money out on some days. So the running total can go down, and the same total can show up on many different days.
- **`k` can be 0 or negative.** A stretch worth 0 is a run where the money put in equals the money taken out. A negative `k` asks for a net loss of `|k|` rupees.
- **A stretch is never empty.** With `k = 0` it is tempting to say "the empty run has total 0". It does not count: `l ≤ r`, so at least 1 day.
- **Days are numbered from 1,** and we print 1-based `l` and `r`.

The shape of the solution, before we know it:

```
read a -> walk r = 1, 2, ... -> is there an l with total(l..r) == k? -> if yes, take the largest such l, print l r, stop -> if never, print -1
```

> **Note:** When a problem has two tie rules, write them as "first by X, then by Y" and check which one is applied first. Here it is "first by the end, then by the length". Swapping them gives a different, wrong answer.

### Questions about the input

- How many days? **From 1 to 2 · 10^5.**
- How big is one change? **From -10^9 to 10^9.** Negative, zero and positive are all allowed.
- How big is `k`? **From -10^15 to 10^15.** Far beyond an `int`.
- How big can a total get? **Up to `2 · 10^5 · 10^9 = 2 · 10^14` in size.** So the running total needs a 64-bit type: `long long` in C++, `long` in Java. Even 3 days of 10^9 make 3 · 10^9, which an `int` cannot hold.

### Questions about the output

- Is there always an answer? **No.** If no stretch has total `k`, we print `-1`.
- Can several outputs be right? **No.** The two rules pick exactly one stretch.
- Can `l` equal `r`? **Yes,** a single day worth `k` is a stretch.

Short questions, but each one changes the code: 64-bit totals, a `-1` branch, and a careful look at `k = 0`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 7, k = 4`, changes `2 -2 3 -1 2 3 1` → `3 5`.

**Why this example?** It has negative values, and on day 5 two different stretches reach `k`. That is exactly the situation where Rule 2 decides, so it tests whether we pick the shorter one.

**Example 2:** `n = 4, k = 10`, changes `1 2 3 -5` → `-1`.

**Why this example?** No stretch reaches 10. The largest total is `1 + 2 + 3 = 6`. It tests the `-1` branch.

**Example 3:** `n = 5, k = 0`, changes `5 -3 -2 0 4` → `1 3`.

**Why this example?** `k = 0`, and the answer starts on day 1. Both are traps for the fast idea we are about to build, as we will see.

Let's start from index 0 on Example 1 and test every stretch by hand, end by end:

- `r = 1`: days 1..1 = 2. Not 4.
- `r = 2`: days 2..2 = -2, days 1..2 = 0. Not 4.
- `r = 3`: days 3..3 = 3, days 2..3 = 1, days 1..3 = 3. Not 4.
- `r = 4`: days 4..4 = -1, days 3..4 = 2, days 2..4 = 0, days 1..4 = 2. Not 4.
- `r = 5`: days 5..5 = 2, days 4..5 = 1, days 3..5 = 4. Found!

We walked `l` downwards from `r`, so the first hit for `r = 5` is the largest `l`, the shortest stretch. We stop and print `3 5`. If we kept going we would also find days 1..5 = 4, but we do not need it.

Observations:

- **The ends are tried in order,** so the first end with a hit is the answer's `r`. We can stop right there.
- **For a fixed `r`, we want the largest `l`.** Walking `l` down from `r` finds it first.
- **Values are negative, so a sliding window does not work.** A window grows while the total is below `k` and shrinks when it is above. With negative values, adding a day can make the total smaller, so "too small, grow" is no longer a safe rule.
- **The total of `l..r` is a difference of two prefixes:** `pre[r] - pre[l - 1]`, with `pre[0] = 0`.

### Brute force

The hand method is already a program.

```
for r = 1 to n:
    total = 0
    for l = r down to 1:
        total = total + a[l]
        if total == k: print l, r and stop
print -1
```

It is correct: ends are tried from the smallest, and for each end the starts are tried from the largest, so the first hit follows both rules.

How slow is it? When there is no answer, the inner loop runs `r` times for every `r`: `1 + 2 + ... + n = n(n + 1) / 2`. For `n = 2 · 10^5` that is about **2 · 10^10 additions**. Even C++ needs many seconds. On small tests it is a fine checker, and it is our `brute.py`.

### Optimal

Let's use the observation about prefixes. With `pre[i] = a[1] + ... + a[i]` and `pre[0] = 0`:

```
total(l..r) = pre[r] - pre[l - 1] = k   <=>   pre[l - 1] = pre[r] - k
```

So for a fixed end `r` the question "is there a start `l`?" becomes **"did the value `pre[r] - k` appear as an earlier prefix `pre[d]`, with `0 ≤ d ≤ r - 1`?"** If yes, `l = d + 1`. That is a lookup in a hash map from prefix value to day, in O(1).

Now the tie rule. For a fixed `r` we want the largest `l`, so the largest `d`. If the value `pre[r] - k` appeared on several days, we want the **last** one. So the map stores, for every prefix value, **the last day it was seen**. Every time we see a value again, we overwrite its day. That is the opposite of the "longest stretch" problems in this chapter, where we keep the first day and never overwrite.

Three details make it exact:

1. **The start entry `{0: 0}`.** `pre[0] = 0` belongs to "day 0", before any change. A stretch that starts on day 1 has `l - 1 = 0`, and it is found only if the map already holds 0 at day 0.
2. **Look up before you store.** For `r` we must search among days `0..r - 1`. If we store `pre[r]` first, then with `k = 0` the lookup `pre[r] - 0 = pre[r]` finds day `r` itself, and we would print `l = r + 1`, an empty stretch.
3. **Stop at the first hit.** The ends are visited in order, so the first `r` with a hit satisfies Rule 1. We print and stop.

Let's walk Example 1 with `k = 4`. The map starts as `{0: 0}`.

- `r = 1`: `pre = 2`, need `2 - 4 = -2`. Not in the map. Store `2 → 1`.
- `r = 2`: `pre = 0`, need `-4`. Not there. Store `0 → 2`. **The day for 0 changes from 0 to 2.**
- `r = 3`: `pre = 3`, need `-1`. Not there. Store `3 → 3`.
- `r = 4`: `pre = 2`, need `-2`. Not there. Store `2 → 4`, overwriting day 1.
- `r = 5`: `pre = 4`, need `0`. The map says `0 → 2`. So `l = 3`, and we print `3 5`.

Look at the step for `r = 2`. The prefix 0 was first seen on day 0 and again on day 2. Because we keep the last day, the lookup on day 5 returns 2, which gives days 3..5. If we had kept the first day, the lookup would return 0, which gives days 1..5: a correct total, but the longer stretch.

Example 3 shows the other two details. The changes are `5 -3 -2 0 4` and `k = 0`. The prefixes are `5, 2, 0, 0, 4`. On `r = 1` we need `5 - 0 = 5`. The map holds only `{0: 0}`, so no hit, and then we store `5 → 1`. On `r = 2` we need 2: no. On `r = 3` the prefix is 0 and we need 0: the map has `0 → 0`, so `l = 1` and we print `1 3`. Without the start entry we would miss this, and the next hit would be `r = 4` with need 0 and `0 → 3`, giving the wrong `4 4`. And with "store before lookup", already on `r = 1` the map would hold `5 → 1` and the need 5 would find it, printing `2 1`, which is not a stretch at all.

**Why is it correct?** At the moment we look up for end `r`, the map holds exactly the prefixes of days `0..r - 1`, each with the last day it appeared. A stretch `l..r` with total `k` exists exactly when `pre[r] - k` is among them, and the largest valid `l - 1` is the last day of that value. We try `r = 1, 2, ...` in order and stop at the first hit, so `r` is the smallest end that has any stretch, and `l` is the largest start for it. If we never hit, no stretch has total `k`, and we print `-1`.

Now the tempting wrong turns.

The first is to copy the map from the "longest stretch" problem, where each prefix keeps its **first** day: `if pre not in map: map[pre] = r`. On Example 1 it finds days 1..5. **But this gives the wrong answer!** The total is right, but the stretch is not the shortest. The lesson: the choice "first or last occurrence" is not a detail of the trick, it is how the map encodes the tie rule. Longest wants the earliest `l - 1`, so keep the first. Shortest wants the latest, so keep the last.

The second is to forget `{0: 0}`. Everything still looks fine on Example 1, because its answer does not start on day 1. It breaks the moment the answer is a whole prefix, as in Example 3.

The third is the order of the two map lines. "Store, then look up" passes Example 1 and Example 2. It fails only when `k = 0`, which is why a `k = 0` example is on our list.

> **Note:** For every "prefix + map" loop, say aloud which days the map holds at the moment of the lookup. Here it must be days `0..r - 1`: day 0 from the start entry, and not day `r`. Two of the three classic bugs are wrong answers to that one question.

**C++: a 64-bit prefix, `unordered_map` from value to the last day.**

```cpp
unordered_map<long long, int> last;
last[0] = 0;
long long pre = 0;
for (int r = 1; r <= n; r++) {
    pre += a[r];
    auto it = last.find(pre - k);
    if (it != last.end()) {
        cout << it->second + 1 << " " << r << "\n";
        return 0;
    }
    last[pre] = r;
}
cout << -1 << "\n";
```

`last[pre] = r` overwrites an older day, which is exactly the "keep the last" rule. `find` does not insert anything, so a miss leaves the map unchanged.

**Java: the same with `HashMap<Long, Integer>`.**

```java
HashMap<Long, Integer> last = new HashMap<>();
last.put(0L, 0);
long pre = 0;
for (int r = 1; r <= n; r++) {
    pre += a[r];
    Integer d = last.get(pre - k);
    if (d != null) {
        System.out.println((d + 1) + " " + r);
        return;
    }
    last.put(pre, r);
}
System.out.println(-1);
```

The key type is `Long`, and `pre` and `k` are `long`. Write the start entry as `0L`, not `0`: `last.put(0, 0)` would box the key as an `Integer`, and a `Long` lookup never matches an `Integer` key. `get` returns `null` on a miss, so compare with `null`, not with 0, because day 0 is a real answer.

## Writing The Solution

If the walk above is clear, this part is short. Sanity checks first:

- Is `pre` 64-bit, and is `k` read as 64-bit?
- Does the map start with the entry value 0 at day 0?
- Is the lookup of `pre - k` done before `pre` is stored for day `r`?
- Does the map overwrite the day of a value that appears again (last occurrence)?
- Do we stop at the first hit, and print `-1` only after the loop?
- Is the printed `l` equal to the stored day plus 1?

[[code-tabs]]

All 5 programs walk the days once with a running prefix, look up `pre - k`, and stop at the first hit. C++ uses `unordered_map` and Java uses `HashMap<Long, Integer>`. The C version has a small hash table of its own, with open addressing. In JavaScript every prefix is at most 2 · 10^14 in size, and `pre - k` stays below 2^53, so a plain `Map` with number keys is exact.

## Testing / Reflection

Let's run the code on Example 1 and watch the map change.

[[visual:gullak-dry-run]]

Days 1 to 4 each need a value that was never a prefix: -2, -4, -1, -2. Meanwhile the map learns 2, then 0 again on day 2, then 3, then 2 again on day 4. On day 5 the need is 0, last seen on day 2, so the answer is days 3 to 5.

**Time complexity:** O(n). Each day does one addition, one lookup and at most one store, each O(1) on average. For `n = 2 · 10^5` that is about 6 · 10^5 map steps, against 2 · 10^10 for the brute force.

**Space complexity:** O(n) for the map: at most `n + 1` different prefix values.

Interesting observations:

- **A sum condition on a stretch is an equality between two prefixes.** `total(l..r) = k` becomes `pre[l - 1] = pre[r] - k`, a lookup.
- **First or last occurrence is the tie rule.** Keep the first for the longest stretch, the last for the shortest.
- **Stopping early is allowed** because the ends are visited in the order the tie rule wants.
- **Negative values are why we need the map.** With only positive values a sliding window would also work, since every prefix would appear once.

How we tested it:

- The brute force, walking every start for every end, checked every small test.
- Arrays with many zeros repeat a prefix value for a long time, so keeping the first day gives a longer stretch. They catch the first-occurrence map.
- Tests whose answer starts on day 1 catch a map without the start entry.
- Tests with `k = 0` catch "store before lookup".
- Values near 10^9 with `k` above 2^31 catch a 32-bit prefix.
- Tests with even values and an odd `k`, or `k = 10^15`, have no answer and check the `-1`.

Common mistakes:

- Keeping the first occurrence of each prefix.
- Forgetting the start entry `{0: 0}`.
- Storing `pre[r]` before the lookup.
- Keeping `pre` in an `int`, or putting the start entry in a Java map as an `Integer` key.
- Comparing the map's day with 0 instead of checking "is it present".
- Printing a 0-based `l`.

Related problems in this chapter: `longest-zero-total-stretch` (the same lookup, first occurrence, for the longest stretch worth 0), `longest-target-stretch-signed` (the longest stretch worth `k`), and `stretches-divisible-by-k` (count stretches instead of finding one).

Interview follow-ups:

- **What if you want the stretch that starts first instead?** Read the notebook backwards with suffix sums, and the same idea applies with "end" and "start" swapped.
- **What if you want the shortest stretch anywhere, not just at the earliest end?** Do not stop at the first hit. For every `r` compute `r - last[pre - k]` and keep the smallest. Still O(n).
- **What if you need all stretches with total `k`?** Store a list of days for each prefix value. The count of answers can be about `n^2 / 4`, so the output itself can be huge.
- **What if the values are all positive?** Then each prefix value appears once, and two pointers find the answer with O(1) extra memory.
- **What if `k` changes per question?** Each question costs a fresh O(n) pass; there is no simple way to share the map between different targets.

**Revision card:** `last = {0: 0}`; for `r = 1..n`: `pre += a[r]`; if `pre - k` in `last` → print `last[pre - k] + 1, r` and stop; else `last[pre] = r`; after the loop print `-1`. O(n), 64-bit.

**A stretch total is a difference of two prefixes, so finding a stretch is looking up a prefix: and whether the map keeps the first or the last day is how it obeys the tie rule.**
