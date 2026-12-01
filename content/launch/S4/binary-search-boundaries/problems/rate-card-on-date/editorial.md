## Problem

**A rate card lists `n` changes `(d[i], r[i])` with strictly increasing days: from day `d[i]` the rate is `r[i]`, until the next change. For each of `q` asked days `t`, print the rate in force on day `t`, which is the rate of the last change on or before day `t`, or -1 if `t` is before the first change.**

```
Input:
5 6
3 35
10 38
11 36
20 40
31 42
1 3 9 10 25 100

Output:
-1
35
35
38
40
42
```

Day 1 is before the first change on day 3, so no rate was in force: -1. On day 3 the first rate starts: 35. Day 9 is still under that rate: 35. Day 10 is a change day, and the new rate 38 starts that very day. Day 25 falls after the change on day 20: 40. Day 100 is after the last change, whose rate 42 is still in force.

## Understand The Problem

Let's slow down and draw the rate card as a timeline, because the whole problem is a question about where a day falls on it.

```
day:   1  2 | 3 ... 9 | 10 | 11 ... 19 | 20 ... 30 | 31 ...
rate:  none |   35    | 38 |    36     |    40     |  42 ...
```

- **Each change opens a stretch of days.** The change `(d[i], r[i])` is in force from day `d[i]` up to day `d[i + 1] - 1`. The last change stays in force for ever.
- **A change day belongs to the new rate.** On day 10 the rate is 38, not 35. "From day `d`" includes day `d`.
- **Days before the first change have no rate.** The answer there is -1.
- **A stretch can be 1 day long.** The change on day 10 is followed by a change on day 11, so the rate 38 holds only on day 10.

So the rate in force on day `t` belongs to **the last change whose day is `≤ t`**. Along the card, the test "`d[i] ≤ t`" is true, true, ..., true, then false, false, ..., because the days only grow. That is exactly a "last true".

> **Note:** "The last change on or before `t`" and "the first change on or after `t`" sound alike and are easy to swap. On a change day they are the same change, so a few hand checks on change days will not show the mistake. Always try a day **between** 2 changes too.

The shape of the solution, before we know it:

```
read n, q and the n changes -> for each t: find the last change with d <= t -> print its rate or -1
```

### Questions about the input

- How many changes? **From 1 to 2 · 10^5.**
- How many asked days? **From 1 to 2 · 10^5.**
- How big are the days and the rates? **From 1 to 10^9.** Both fit in an `int`.
- Are the change days sorted? **Yes, strictly increasing.** No 2 changes fall on the same day.
- Are the asked days sorted? **No.** They come in any order and can repeat.

### Questions about the output

- How many lines? **1 per asked day, `q` lines.**
- What can a line hold? **One of the rates on the card, or -1.**
- When is it -1? **Exactly when `t < d[0]`,** the first change day. Every other day is covered.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few asked days by hand.

**Example 1:** Sample 1, the changes `(3, 35) (10, 38) (11, 36) (20, 40) (31, 42)` with the days `1 3 9 10 25 100` → `-1 35 35 38 40 42`.

**Why this example?** It asks about a day before every change, the first change day itself, a day just before a change, a change day that starts a 1-day stretch, a day in the middle of a stretch, and a day after the last change. Every kind of position on the timeline appears once. It is also the dry run of this page.

**Example 2:** Sample 2, the changes `(1, 50) (2, 52) (5, 55)` with the days `2 4 5 1` → `52 52 55 50`.

**Why this example?** 3 of the 4 asked days are change days, and the first change is on day 1, so no answer is -1. A program that treats a change day as still under the old rate prints `50 52 52 -1` here. Day 4, between 2 changes, catches a program that looks at the next change instead of the last one.

**Example 3:** Sample 3, the single change `(1000000000, 7)` with the days `999999999 1000000000` → `-1 7`.

**Why this example?** It uses the largest day. The day just before the only change has no rate, and the change day itself has it. A program that "fixes" a missing change by using the first one prints 7 twice.

Let's start from the first change and answer Example 1 by hand, the slow way: for each asked day, read the card from the top and remember the last change that has already started.

- Day 1: the first change is on day 3, which is after day 1. Nothing has started. Print -1.
- Day 3: `(3, 35)` has started (3 ≤ 3); `(10, 38)` has not. Print 35.
- Day 9: `(3, 35)` has started; `(10, 38)` has not (10 > 9). Print 35.
- Day 10: `(3, 35)` and `(10, 38)` have started; `(11, 36)` has not. The last started is `(10, 38)`. Print 38.
- Day 25: `(3, 35)`, `(10, 38)`, `(11, 36)` and `(20, 40)` have started; `(31, 42)` has not. Print 40.
- Day 100: all 5 have started. The last is `(31, 42)`. Print 42.

Observations:

- **The changes that have started on day `t` are a prefix of the card.** If `d[i] ≤ t`, then every earlier change also has `d[j] < d[i] ≤ t`. So "started" is true for the first few changes and false for the rest.
- **We need the end of that prefix.** The last change with `d[i] ≤ t` is the one in force. That is a "last true" on the test `d[mid] <= t`.
- **An empty prefix means -1.** If even `d[0] > t`, nothing has started, and the search must say so with its default value.
- **The rate values do not matter for the search.** Rates can go up or down; we only search the days and then read the rate at the index we found.

**A wrong turn first.** "Find the change for day `t`" sounds like "find `t` in the sorted days", and the search we know best for that is the lower bound: the first change with `d[i] ≥ t`. On a change day it finds that very change, which is right. On Example 1, day 9, it finds the first change with day `≥ 9`, which is `(10, 38)`, and prints 38. **But this gives the wrong answer!** On day 9 the rate 38 has not started yet; the answer is 35. **Lesson: the lower bound finds the next change, the one that has not happened yet when `t` is between changes. The rate in force comes from the last change that has already happened: the last `d[i] ≤ t`, which is 1 index before the upper bound.**

**A second wrong turn.** Someone writes the "last true" correctly but with `d[mid] < t`, because "a change before day `t`" sounds right. On Example 2, day 2, the last change with day `< 2` is `(1, 50)`, so it prints 50. **But this gives the wrong answer!** The rate 52 starts on day 2 itself. **Lesson: read "from day `d`" as "on day `d` and after". A change day belongs to its own change, so the test is `≤`, not `<`.**

**A third wrong turn.** The search returns -1 when `t` is before every change, and someone wants to avoid reading `r[-1]`, so they write `idx = max(idx, 0)` and print `r[idx]`. On Example 3, day 999999999, that prints 7. **But this gives the wrong answer!** No rate was in force yet; the answer is -1. **Lesson: a "not found" value is an answer, not an error to be patched. Check it and print what the statement asks for.**

### Brute force

The plain way does what we did by hand: for each asked day, walk the whole card and remember the rate of the last change on or before that day.

```
for each asked day t:
    ans = -1
    for i = 0 .. n - 1:
        if d[i] <= t: ans = r[i]
    print ans
```

It is clearly correct: every change that has started overwrites `ans`, and the changes come in order of day, so the last overwrite is the last change on or before `t`. If nothing has started, `ans` stays -1. It does not even need the days to be sorted to find a started change, only to know which one is last.

How slow is it? Each asked day walks all `n` changes. With `n = q = 2 · 10^5`, that is `4 · 10^10` steps. In our largest tests (5 · 10^4 changes and up to 1.5 · 10^5 asked days, kept short so the input stays under 900 KB) it is about `5 · 10^9` to `7.5 · 10^9` steps, and the C++ version runs for about 4 to 6 seconds against a 1 second limit. It is a fine checker for small tests.

Where is the waste? The card is sorted by day, and the brute force reads it like an unsorted list. One look at the middle change tells us which half the answer is in.

### Optimal

Use "last true" on the test `d[mid] <= t`, with the default `idx = -1`.

```
lo = 0, hi = n - 1, idx = -1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if d[mid] <= t: idx = mid, lo = mid + 1    // change mid has started; a later one may have too
    else: hi = mid - 1                          // change mid has not started, nor any after it
print r[idx] if idx >= 0 else -1
```

Let's walk Example 1 with 0-based indexes. The days are `d = 3 10 11 20 31`.

- Day 1: `mid = 2` (`d = 11 > 1`, `hi = 1`), `mid = 0` (`3 > 1`, `hi = -1`). The loop ends with `idx = -1`. Print -1.
- Day 3: `mid = 2` (`11 > 3`, `hi = 1`), `mid = 0` (`3 ≤ 3`, `idx = 0`, `lo = 1`), `mid = 1` (`10 > 3`, `hi = 0`). `idx = 0`. Print `r[0] = 35`.
- Day 9: the same probes, with `3 ≤ 9` and `10 > 9`. `idx = 0`. Print 35.
- Day 10: `mid = 2` (`11 > 10`, `hi = 1`), `mid = 0` (`3 ≤ 10`, `idx = 0`, `lo = 1`), `mid = 1` (`10 ≤ 10`, `idx = 1`, `lo = 2`). `idx = 1`. Print 38.
- Day 25: `mid = 2` (`11 ≤ 25`, `idx = 2`, `lo = 3`), `mid = 3` (`20 ≤ 25`, `idx = 3`, `lo = 4`), `mid = 4` (`31 > 25`, `hi = 3`). `idx = 3`. Print 40.
- Day 100: `mid = 2`, `3`, `4` are all `≤ 100`. `idx = 4`. Print 42.

All 6 match the hand run. And Example 2, where the strict test failed: days `1 2 5`, asked day 2. `mid = 1` (`2 ≤ 2`, `idx = 1`, `lo = 2`), `mid = 2` (`5 > 2`, `hi = 1`). `idx = 1`. Print 52, the rate that starts on day 2.

**Why is it correct?** The test `d[i] <= t` is true for a prefix of the card and false after it, because the days strictly increase. The invariant of the loop is: every index left of `lo` has `d ≤ t`, every index right of `hi` has `d > t`, and `idx` is the largest index seen so far with `d ≤ t` (or -1). When `d[mid] ≤ t`, `mid` is a candidate, so we save it and look only to the right for a later one. When `d[mid] > t`, `mid` and everything right of it are too late, so we drop them. When `lo > hi`, no index is left unknown, so `idx` is the last index with `d ≤ t`, or -1 if there is none. The change at `idx` started on or before day `t`, and the next change (if any) starts after day `t`, so `r[idx]` is exactly the rate in force.

**A picture of the search.** Think of the card as a staircase over the days: flat on each stretch, with a step up or down at every change day. The asked day `t` is a point on the floor. The search does not look for `t` among the change days, because `t` is usually not a change day at all. It looks for the **last step that stands at or to the left of `t`**. Every probe asks only "is this step at or left of `t`?", and the answer splits the card into a "yes" prefix and a "no" suffix. That is why the search works on any day, change day or not, and why it does not care about the heights of the steps, the rates.

**Day by day, what does the search look at?** For day 9 in Example 1, it looks at days 11, 3 and 10, in that order. It never sees a day equal to 9, and it does not need to: it only needs to know that 3 is at or before 9 and that 10 is after it, so the change on day 3 is the last one that has started. This is the main difference from the plain search of the last chapter, which stops when it finds the value; a boundary search never stops early and always ends with `lo > hi`.

**A useful link to the library.** The last index with `d ≤ t` is 1 before the first index with `d > t`. That first index is `upper_bound(d.begin(), d.end(), t)` in C++, or `bisect_right(d, t)` in Python. So `upper_bound(...) - 1` gives the same `idx`, including -1 when the upper bound is index 0. It passes too. What does **not** work is `lower_bound(...)`, which is the first wrong turn.

> **Note:** You may also see this search in the half-open form, `lo = 0, hi = n` and `while (lo < hi)`, which finds the upper bound and then subtracts 1. It gives the same index. We keep the closed form of the chapter, with `idx = -1` written at the start, so the "before every change" case is visible in the code and not hidden in a `- 1`.

**C++.**

```cpp
int lo = 0, hi = n - 1, idx = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (d[mid] <= t) { idx = mid; lo = mid + 1; }
    else hi = mid - 1;
}
int ans = idx >= 0 ? r[idx] : -1;
```

Store the days and the rates in 2 vectors, `d` and `r`, read in pairs. A `vector<pair<int, int>>` works too, but then the search compares only `.first`; 2 plain arrays keep the test short.

**Java.**

```java
int lo = 0, hi = n - 1, idx = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (d[mid] <= t) { idx = mid; lo = mid + 1; }
    else hi = mid - 1;
}
int ans = idx >= 0 ? r[idx] : -1;
```

Java's `Arrays.binarySearch(d, t)` returns the index of `t` if it is a change day, and `-(insertion point) - 1` if it is not. The rate index is then the index itself, or `insertion point - 1`, which is easy to get wrong by 1. The loop above needs no such decoding.

**Complexity boxes.** The brute force is O(n · q). Each search is O(log n), about 18 steps for `n = 2 · 10^5`. Could we do better? If the asked days were sorted, 1 sweep with 2 pointers would answer all of them in O(n + q). Here they come in any order, so we would have to sort them first and remember their positions, which costs O(q log q), no better than searching. Since the card is already sorted, a binary search per asked day is the natural fit.

## Writing The Solution

If the timeline and the "last true" are clear, the code is short. Sanity checks first:

- Does the search use `d[mid] <= t`, with `<=`, so a change day belongs to its own change?
- Is it a "last true": on success `idx = mid; lo = mid + 1`?
- Does `idx` start at -1, and is -1 printed when it stays there?
- Is the rate read only when `idx >= 0`, so `r[-1]` is never touched?
- Are the days and rates read in pairs, in the order of the card?
- Is the input read fast, and are the `q` answers collected in 1 output string?

**About the input size.** The largest tests have up to 2 · 10^5 changes or 2 · 10^5 asked days, close to 900 KB of input. So C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`), and both build the whole output in 1 string before printing.

**About the numbers.** Days and rates are at most 10^9, which fits in a 32-bit `int` (its limit is about 2.1 · 10^9). Nothing is added or multiplied, so no value can grow past that. The only arithmetic is `lo + (hi - lo) / 2` on indexes, which is safe for any `n`.

**About reading the pairs.** Each line of the card holds 2 numbers, and the asked days come on 1 line at the end. A token reader that splits on any whitespace handles both shapes without caring about lines: read `n` pairs, then `q` single numbers. Reading line by line and splitting each line is also fine, but then the last line must be split into `q` numbers, and a stray space at the end of a line must not create an empty token. The fast readers in all 5 programs skip every kind of whitespace, so they are safe.

**Test it against the brute force.** A short stress loop: random cards with up to 10 changes on days 1 to 30, asked days from 1 to 35, and a comparison with the walk over the whole card. Make sure some asked days fall on change days, some between, and some before the first change. Such a loop catches all 3 wrong turns within a few tries.

[[code-tabs]]

All 5 programs read the changes into 2 arrays and answer each asked day with the same "last true" loop. JavaScript keeps them in `Int32Array`s, which hold every value up to 10^9 exactly. The C version reads each pair with 1 `scanf("%d %d")`.

## Testing / Reflection

Let's run the code on Sample 1. First the 5 changes are loaded, then each asked day is answered by 1 search.

[[visual:rate-card-dry-run]]

The asked days 1, 3, 9, 10, 25 and 100 land before the card, on the first change, inside the first stretch, on a change day, inside a later stretch and after the last change, and print -1, 35, 35, 38, 40 and 42.

**Time complexity:** O(n) to read the card, and O(log n) per asked day, so O(n + q log n) in all. For `n = q = 2 · 10^5` that is about `4 · 10^6` steps, against `4 · 10^10` for the brute force.

**Space complexity:** O(n) for the 2 arrays of days and rates.

Interesting observations:

- **"In force on day `t`" is a last true.** The changes that have started form a prefix, and the one in force is its last element.
- **Lower bound and upper bound answer different questions.** The first `d ≥ t` is "the next change from today"; the last `d ≤ t` is "the change we are living under today". On a change day they agree, and that is why the bug hides.
- **The search ignores the rates.** Rates can rise, fall or repeat. Only the days are sorted, and only the days are searched.
- **The same pattern answers many "what was in force then?" questions.** Tax slabs by date, the class teacher of a section by term, the version of a file at a time: a sorted list of start times and a last true.

How we tested it:

- The brute force, walking the whole card, checked every small test.
- Asked days between 2 changes catch the lower bound.
- Asked days equal to change days catch `<` instead of `≤`.
- Asked days before the first change catch the clamp to the first rate, and cards whose first change is on day 1 check that -1 never appears there.
- Days and rates of 10^9, 1-day stretches and a card with a single change check the edges of the search.
- 5 · 10^4 changes with up to 1.5 · 10^5 asked days catch the O(n · q) walk.

Common mistakes:

- Using the first change on or after `t` instead of the last change on or before it.
- Testing `d[mid] < t`, which gives a change day the old rate.
- Printing `r[0]` (or reading `r[-1]`) when `t` is before every change.
- Decoding `Arrays.binarySearch` in Java and being off by 1 for days that are not change days.
- Searching the rates instead of the days.

Related problems in this chapter: `which-slot-is-booked` (the same "last start `≤ t`", then a check that `t` is still inside the slot), `last-affordable-day` (a "last true" on prices instead of days) and `first-tall-enough-pole` (a "first true", and the array to search has to be built first).

Interview follow-ups:

- **What if a new rate change can be added at any time, always after the last one?** Append it to the arrays; they stay sorted, and the same search works.
- **What if changes can be added for any day, even in the past?** A sorted array is slow to insert into. Keep the card in a balanced tree keyed by day, such as `std::map<int, int>`, and use `upper_bound(t)` and step back 1, or Java's `TreeMap.floorEntry(t)`, which is exactly "the last key `≤ t`".
- **What if the question is the total money for `v` litres a day over days `a` to `b`?** Precompute, for each change, the money of its whole stretch, take prefix sums, and use 2 searches for the partial stretches at the ends.
- **What if the cooperative also wants, for each slip, the day the rate in force had started?** That is `d[idx]`, read from the same index; nothing new is searched. And the day it ends is `d[idx + 1] - 1`, or "still running" when `idx` is the last change.
- **What if the asked days are sorted?** Walk the card and the days together with 2 pointers: O(n + q), no binary search.

**Revision card:** changes `(d[i], r[i])` with sorted days; the rate in force on day `t` is `r[idx]` for the last `d[idx] ≤ t`; last true with `idx = -1` and `lo = mid + 1` on success; -1 if `idx` stays -1; O(log n) per day; never the first `d ≥ t`, never `<`, never a clamp to the first rate.

**When a question asks what was in force at a moment, search for the last start at or before that moment, and treat "no start yet" as a real answer.**
