## Problem

**Given the tickets `a[1..n]` sold on `n` bus trips and a target `k`, count the stretches of trips in a row (trip `l` to trip `r`) whose average number of tickets is exactly `k`.**

```
Input:
6 3
3 1 5 3 2 4

Output:
10
```

The target is 3 tickets per trip. For example, trips 1 to 3 sold `3 + 1 + 5 = 9` tickets in 3 trips, an average of 3. Trips 2 to 5 sold `1 + 5 + 3 + 2 = 11` tickets in 4 trips, an average of 2.75, so that stretch does not count. In all, 10 stretches average exactly 3.

## Understand The Problem

Let's not jump to code. This is a review problem, so the statement does not tell us which tool to use. We first read it slowly, and we note every word that could be a clue.

- **The input is a list of counts in a fixed order.** Trip 1, trip 2, and so on. We may not reorder the trips, because a stretch is "trips in a row".
- **A stretch is a contiguous piece `a[l..r]`, with `l ≤ r`.** A single trip is a stretch too. There are `n(n + 1) / 2` stretches in all.
- **The test is on the average, and it says exactly.** Not "at least", not "about". `(a[l] + ... + a[r]) / (r - l + 1)` must equal `k` with no rounding.
- **We count, we do not list.** The output is 1 number.

The shape of the solution, before we know it:

```
read n, k and a[1..n] -> look at the stretches in some clever way -> print 1 count
```

> **Note:** In a timed round, say the task back in your own words before you think about tools: "count pairs `(l, r)` with `l ≤ r` such that the stretch `l..r` has average `k`". Saying "pairs" out loud is already half a hint.

### Questions about the input

- How many trips? **From 1 to 2 · 10^5.**
- How big is a count? **From 0 to 10^9.** A trip can sell 0 tickets.
- How big is `k`? **From 0 to 10^9.** It can be 0.
- Are the counts sorted? **No.** And we must not sort them, because the order defines the stretches.
- Can counts repeat? **Yes.** That changes nothing for us: each stretch is judged on its own.

### Questions about the output

- What do we print? **1 integer, the number of stretches.**
- Can it be 0? **Yes,** when no stretch averages `k`. Sample 3 is such a case.
- How big can it be? If every trip sells exactly `k` tickets, every stretch averages `k`, so the answer is `n(n + 1) / 2 = 200000 · 200001 / 2 = 20000100000`. **That is about 2 · 10^10, far over the `int` limit of `2,147,483,647`.** The count needs 64 bits: `long long` in C++, `long` in Java.
- Is there any rounding? **No.** We will never divide, so there is nothing to round.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

**Example 1:** Sample 1, `k = 3`, `a = 3 1 5 3 2 4` → `10`.

**Why this example?** It has many good stretches of different lengths: 1 trip (`3`), 2 trips (`1 5`), 3 trips (`3 1 5`), and the whole day (6 trips, 18 tickets). Some good stretches start at trip 1 and some start in the middle, so it tests both kinds.

**Example 2:** Sample 2, `k = 0`, `a = 0 0 5 0` → `4`.

**Why this example?** With `k = 0` the average is 0 only when every trip in the stretch sold 0 tickets. The good stretches are trip 1, trip 2, trips 1 to 2, and trip 4. The `5` in the middle splits the day.

**Example 3:** Sample 3, `k = 10`, `a = 1 2 3` → `0`.

**Why this example?** Every count is below the target, so no average can reach it. The answer 0 must be printed, not an empty line.

**Example 4:** `k = 2`, `a = 1 3 2` → `3`.

**Why this example?** The good stretches are `1 3`, `1 3 2` and `2`. Two of the three start at trip 1. A solution that forgets the stretches starting at trip 1 prints 1 here.

Let's start from trip 1 and check Example 1 by hand, the slow way. For every start `l`, we walk `r` to the right, keep a running total, and compare it with `k · length`:

- `l = 1`: totals 3, 4, 9, 12, 14, 18 against 3, 6, 9, 12, 15, 18. Equal at lengths 1, 3, 4 and 6: **4 stretches**.
- `l = 2`: totals 1, 6, 9, 11, 15 against 3, 6, 9, 12, 15. Equal at lengths 2, 3 and 5: **3 stretches**.
- `l = 3`: totals 5, 8, 10, 14 against 3, 6, 9, 12. None.
- `l = 4`: totals 3, 5, 9 against 3, 6, 9. Equal at lengths 1 and 3: **2 stretches**.
- `l = 5`: totals 2, 6 against 3, 6. Equal at length 2: **1 stretch**.
- `l = 6`: total 4 against 3. None.

`4 + 3 + 2 + 1 = 10`. That is the answer, and it is also the brute force in words.

Notice what we compared: **the total against `k · length`**, not the average against `k`. That small step removes the division, and with it every rounding trap. It is the first clue we take from the word "exactly".

### Reading the clues

This is a review chapter, so let's be explicit about which words point to which tool.

- **"stretches of trips in a row"**: contiguous pieces of an array. Our toolbox has 2 tools for those: a **sliding window** and **prefix sums**. A sliding window needs a test that gets "more true" or "less true" as the window grows. An average does not behave like that: adding a trip can push the average up or down. So the window is out, and prefix sums stay. A tiny case shows it: with `k = 3`, the stretch `1` is below target, the stretch `1 5` is on target, and the stretch `1 5 5` is above it. Now take `5 1`: the stretch `5` is above target and `5 1` is on target. Growing a window can move it from below to on target, or from above to on target, so there is no rule like "too big, shrink from the left" that a window could follow.
- **"how many"**: we count pairs `(l, r)`. Counting pairs fast is the job of a **hash map that remembers what we have seen**, as in "pairs with a given difference".
- **"exactly `k`"**: an equality, not an inequality. Equalities are what a hash map can look up. An inequality like "at least `k`" would need sorting or a tree instead.
- **"average"**: the only part that does not fit the usual "total equals target" pattern. We must turn it into a total.

Here is that last step. A stretch averages `k` exactly when

```
a[l] + ... + a[r] = k * (r - l + 1)
```

The right side is `k` added `r - l + 1` times, once for each trip. So we can move 1 `k` to each trip:

```
(a[l] - k) + (a[l + 1] - k) + ... + (a[r] - k) = 0
```

**Subtract `k` from every count, and the question becomes: how many stretches have total 0?** A trip above target gives a positive number, a trip below target a negative one, and a stretch is good when they cancel out.

Let `b[i] = a[i] - k` and let `P[i] = b[1] + ... + b[i]`, with `P[0] = 0`. The total of the stretch `l..r` is `P[r] - P[l - 1]`. It is 0 exactly when

```
P[r] = P[l - 1]
```

So we are counting **pairs of equal running totals**: pairs of positions `x < y` among `0, 1, ..., n` with `P[x] = P[y]`. Each such pair is the stretch `x + 1 .. y`.

Observations:

- **Shifting by `k` turns "average `k`" into "total 0".** This works only because every trip gets the same weight. It is the key idea of the problem.
- **A good stretch is a pair of equal running totals.** The stretch itself never has to be built.
- **`P[0] = 0` must be in the picture.** It stands for "before trip 1", and it pairs with every `P[r] = 0`, which is a good stretch that starts at trip 1.
- **The totals can be negative and large.** `b[i]` goes from `-10^9` to `10^9`, so `P[i]` can reach about `2 · 10^14` in size. 64 bits again.

**A wrong turn first.** The chapter on prefix sums with a map taught "count the stretches whose total is `k`": look up `P[r] - k` in the map. The hand reaches for it at once. On Example 1 it counts the stretches whose total is 3: trip 1 and trip 4, so it prints 2. **But this gives the wrong answer!** The answer is 10. The target here is not a total; it grows with the length of the stretch. A stretch of 3 trips needs 9 tickets, a stretch of 6 needs 18. **Lesson: before you reuse a pattern, check that the target is a fixed number. When it depends on the length, move it inside the elements first.**

**A second wrong turn.** Someone computes the averages with integer division: `total / length == k`. In Example 1, trips 4 to 5 have total 5 and length 2. In C++ or Java, `5 / 2` is 2, so with a target of 2 the check would say yes, while the true average is 2.5. **But this gives the wrong answer!** Integer division throws away the remainder. **Lesson: never test "exactly" with division; multiply instead, or move the target inside as we did.**

### Brute force

The plain way is the hand run above: for every start, walk to the right with a running total.

```
ans = 0
for l = 1 .. n:
    s = 0
    for r = l .. n:
        s += a[r] - k
        if s == 0: ans += 1
print ans
```

It is clearly correct: it looks at every stretch exactly once and uses the shifted test, so there is no division. With 64-bit `s` and `ans` it never overflows.

How slow is it? There are `n(n + 1) / 2` stretches. For `n = 2 · 10^5` that is **about 2 · 10^10 steps**. Our C++ version of this loop took more than 10 seconds on the largest tests, against a limit of 1 second. It is a fine checker for small inputs; it is our `brute.py`.

Where is the waste? For a fixed end `r`, the inner work asks "for which `l` is `P[l - 1] = P[r]`?" and answers it by trying every `l`. That is a lookup question. If we keep a record of every running total seen so far, the answer is a single read.

### Optimal

Walk the trips once, from left to right. Keep:

- `total`, the running total `P[i]` of the shifted counts;
- `seen`, a hash map from a running total to how many times it has appeared so far, starting with `seen[0] = 1` for `P[0]`;
- `ans`, the count of good stretches.

At trip `i`:

1. Add `a[i] - k` to `total`.
2. Every earlier position with the same running total starts a good stretch that ends here. There are `seen[total]` of them: add that to `ans`.
3. Record the current total: `seen[total] += 1`.

The order of steps 2 and 3 matters. If we record first and look up second, every trip pairs with itself, and we count `n` empty stretches.

Let's walk Example 1, `k = 3`, `a = 3 1 5 3 2 4`, so `b = 0 -2 2 0 -1 1`:

| trip `i` | `a[i]` | `a[i] - k` | `total` | `seen[total]` before | `ans` after |
|---|---|---|---|---|---|
| start | - | - | 0 | - | 0 |
| 1 | 3 | 0 | 0 | 1 | 1 |
| 2 | 1 | -2 | -2 | 0 | 1 |
| 3 | 5 | 2 | 0 | 2 | 3 |
| 4 | 3 | 0 | 0 | 3 | 6 |
| 5 | 2 | -1 | -1 | 0 | 6 |
| 6 | 4 | 1 | 0 | 4 | 10 |

The running total 0 appears 5 times (at the start and after trips 1, 3, 4 and 6). Any 2 of these 5 positions give a good stretch, and there are `5 · 4 / 2 = 10` ways to choose 2. The map adds them up as `1 + 2 + 3 + 4 = 10`, one trip at a time. The totals -2 and -1 each appear once, so they give nothing.

Read the table back as stretches: at trip 6, `seen[0]` was 4, from the start and trips 1, 3 and 4. So the 4 good stretches that end at trip 6 are trips 1 to 6, 2 to 6, 4 to 6 and 5 to 6. Check 4 to 6: `3 + 2 + 4 = 9` in 3 trips, average 3. Yes.

Example 4, `k = 2`, `a = 1 3 2`, gives `b = -1 1 0` and totals `0, -1, 0, 0`. The total 0 appears 3 times: `3 · 2 / 2 = 3` stretches. If the map did not start with `seen[0] = 1`, the total 0 would appear only twice, and we would print 1.

Example 2, `k = 0`, `a = 0 0 5 0`, is a nice check of the grouping view. Here `b = a`, because we subtract 0. The totals are `0, 0, 0, 5, 5`. The total 0 appears 3 times, which gives `3 · 2 / 2 = 3` stretches: trip 1, trip 2, and trips 1 to 2. The total 5 appears 2 times, which gives 1 stretch: trip 4 alone. In all `3 + 1 = 4`. Notice how the trip with 5 tickets moves the total from 0 to 5 for good: no stretch can cross it, because nothing after it is negative. With `k = 0` and counts that are never negative, the totals can only stay level or climb, so the good stretches are exactly the runs of zeros. The map does not need to know that; it finds them anyway.

> **Note:** "Start the map with `seen[0] = 1`" is the same rule as "`pre[0] = 0`" in plain prefix sums. It stands for the empty prefix, the moment before the first element. Forgetting it silently drops every stretch that starts at the first element.

**C++.**

```cpp
unordered_map<long long, long long> seen;
seen.reserve(2 * n + 2);
seen[0] = 1;   // before trip 1 the running total is 0
long long total = 0, ans = 0;
for (int i = 0; i < n; i++) {
    total += a[i] - k;
    long long before = seen[total];
    ans += before;
    seen[total] = before + 1;
}
```

`seen[total]` on a missing key creates it with the value 0, which is what we want here, because we store the key right after anyway. `reserve` avoids rehashing while the map grows to up to `n + 1` keys.

**Java.**

```java
HashMap<Long, Integer> seen = new HashMap<>(2 * n + 2);
seen.put(0L, 1);   // before trip 1 the running total is 0
long total = 0, ans = 0;
for (int i = 0; i < n; i++) {
    total += a[i] - k;
    int before = seen.getOrDefault(total, 0);
    ans += before;
    seen.put(total, before + 1);
}
```

The key is a `Long`, because the total does not fit in an `int`. The value can stay an `Integer`: it counts positions, at most `n + 1`. `ans` is a `long`.

**Why is it correct?** Every good stretch `l..r` corresponds to exactly 1 pair of positions `(l - 1, r)` with `P[l - 1] = P[r]` and `l - 1 < r`. When the loop is at trip `r`, the map holds exactly the totals `P[0], ..., P[r - 1]`, so `seen[P[r]]` is exactly the number of good stretches that end at `r`. Adding this for every `r` counts every good stretch once.

**Another way to count, with sorting.** The answer only depends on how many times each total appears: a total that appears `c` times gives `c(c - 1) / 2` stretches. So we can also compute all `n + 1` totals, sort them, and count the groups of equal values. That is O(n log n) and needs no hash map. Our C reference does exactly that, because C has no built-in map. On Example 1 the sorted totals are `-2, -1, 0, 0, 0, 0, 0`: groups of 1, 1 and 5, so `0 + 0 + 10 = 10`.

**Complexity boxes.** The brute force is O(n^2). What is between that and the limit? O(n log n) is the sorting idea above; it is fast enough. O(n) needs O(1) work per trip, and a hash map gives that on average. We cannot go below O(n), because every count must be read.

## Writing The Solution

Sanity checks first:

- Is `k` subtracted from **every** count, before it goes into the total?
- Does the map start with `seen[0] = 1`?
- Do we look up before we store?
- Are `total` and `ans` 64-bit, and is the map key 64-bit too?
- Is there no division anywhere?

**About types.** In Java, `total += a[i] - k` with `a[i]` and `k` stored as `long` is fine. If `a[i]` were read as `int` and `k` as `int`, the difference fits in `int`, but the total does not. A 32-bit total wraps around after about `2^32` tickets of difference and can make 2 different totals look equal. Our hidden tests include a day where the true totals are `0` and `4294967296 = 2^32`; a 32-bit total sees both as 0 and counts a stretch that is not good.

**About the map.** Up to `2 · 10^5 + 1` keys is small for a hash map. In Java the boxing of `Long` keys costs some time, but at this size it stays well under the limit. If you want to avoid the map entirely, use the sorting version.

**Test it against the brute force.** A quick stress test builds confidence: a short script that makes random days with `n` up to 8, counts between 0 and 6 and `k` between 0 and 6, runs the fast program and the brute force, and stops at the first difference. Small counts close to `k` matter, because they make many totals repeat; with random large counts almost no stretch is good and both programs print 0. Such a loop catches a missing `seen[0] = 1` within a few tries, and storing before looking up at once. It will not catch a 32-bit total, because small days have small totals. That needs a test with huge counts on purpose, which is why the hidden tests have the wrap day.

[[code-tabs]]

The 5 programs do the same thing. Python, C++, Java and JavaScript use a map and look up before they store. C sorts the `n + 1` totals and adds `c(c - 1) / 2` for every group. JavaScript keeps the totals as plain numbers, which hold every whole number up to about `9 · 10^15` exactly; our totals stay below `2 · 10^14` and the answer below `2.1 · 10^10`.

## Testing / Reflection

Let's run the code on Sample 1. We watch the running total of the shifted counts, how often it was seen before, and the answer growing.

[[visual:average-stretches-dry-run]]

The total visits 0, -2, 0, 0, -1, 0. Each visit to 0 adds the number of earlier visits: `1 + 2 + 3 + 4 = 10`.

**Time complexity:** O(n) on average, 1 map lookup and 1 map update per trip. For `n = 2 · 10^5` that is about `4 · 10^5` map operations, against about `2 · 10^10` steps for the brute force. The sorting version is O(n log n).

**Space complexity:** O(n) for the map, which holds at most `n + 1` different totals.

Interesting observations:

- **"Average equals `k`" is "total of `a[i] - k` equals 0".** Shifting every element by the target turns a ratio into a sum. The same trick handles "average at least `k`" (total at least 0), though counting those needs a different tool.
- **Counting stretches with total 0 is counting pairs of equal prefix totals.** A total seen `c` times gives `c(c - 1) / 2` stretches.
- **The empty prefix is a real position.** `P[0] = 0` is what lets a stretch start at trip 1.
- **Hash map or sort, both work.** The map is O(n) on average; sorting is O(n log n) and has no worst case surprises. Knowing both is useful in an interview.

How we tested it:

- Every stretch was checked by the brute force on all small tests.
- A day where every trip sells exactly `k` gives the largest answer, `20000100000`, which breaks a 32-bit count.
- A day built from blocks `10^9 10^9 10^9 10^9 294967296` makes the true totals step by `2^32`, which a 32-bit total cannot tell apart.
- Example 4 and several hidden tests have good stretches that start at trip 1, which catches a map without `seen[0] = 1`.
- Days where every count is below `k` check that 0 is printed.
- Tests where counts and `k` are near `5 · 10^8` and jump by `5 · 10^8` keep the totals large and the map busy.
- `2 · 10^5` trips with counts close to `k` make the O(n^2) loop far too slow.

Common mistakes:

- Counting stretches whose **total** is `k` instead of whose **average** is `k`.
- Testing the average with integer division, which rounds `2.5` down to 2.
- Starting with an empty map, so stretches from trip 1 are lost.
- Storing the current total before looking it up, which adds `n` empty stretches.
- Keeping the total or the count in 32 bits.

Edge cases tested: 1 trip that equals `k` (answer 1) and 1 trip that does not (answer 0); `k = 0` with runs of zeros; every count equal to `k`; every count below `k`; counts that alternate `k - 1` and `k + 1`; the 32-bit wrap day; and the largest days.

Related problems in this chapter: `least-frequent-badge` (a plain frequency map), `matching-letter-tiles-pairs` (counting pairs that share a key, multiplied out) and `streak-with-k-sick-leaves` (stretches again, but of sorted days and with a budget).

Interview follow-ups:

- **What if you must print the longest such stretch instead of the count?** Store the first position of each total instead of its count; at every trip the longest good stretch ending here starts right after the first position with the same total.
- **What if the average must be at least `k`?** Then you count pairs `P[l - 1] ≤ P[r]`, an inequality. A hash map cannot do that; a merge-sort count or a Fenwick tree over the sorted totals does it in O(n log n).
- **What if `k` is a fraction, like `7 / 2`?** Multiply everything by the denominator: test `2 · a[i] - 7` instead of `a[i] - k`. The totals stay whole numbers.
- **What if the counts arrive as a stream and the answer must be printed after every trip?** The loop already works that way: print `ans` after each step.

**Revision card:** subtract `k` from every count; a good stretch is a pair of equal running totals; walk once with a map that starts at `seen[0] = 1`, look up before you store, and keep the total, the key and the answer in 64 bits.

**When a stretch must average exactly a target, move the target inside every element first; then "average" becomes "total 0", and a map of running totals counts the stretches in 1 pass.**
