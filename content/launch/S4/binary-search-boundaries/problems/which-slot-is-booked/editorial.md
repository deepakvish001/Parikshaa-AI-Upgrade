## Problem

**There are `n` bookings sorted by start. Booking `i` holds the minutes `s[i]` to `s[i] + d[i] - 1`, and no 2 bookings share a minute. For each of `q` minutes `t`, print the number of the booking that holds `t`, or 0 if the tractor is free.**

```
Input:
5 3
10 11
25 1
40 16
70 21
100 31
25 60 90

Output:
2
0
4
```

The 5 bookings hold the minutes 10 to 20, 25, 40 to 55, 70 to 90 and 100 to 130. Minute 25 is booking 2, which lasts just that 1 minute. Minute 60 falls after booking 3 is over (its last minute is 55) and before booking 4 starts (at 70), so the tractor is free: 0. Minute 90 is the last minute of booking 4, because `70 + 21 - 1 = 90`.

This is the question behind every booking screen: a hall, a doctor's slot, a court, a tractor. "Who has it at this moment?" Answering it fast for many moments is a binary search, but not the one you write first.

## Understand The Problem

Break the statement into parts:

- **A booking is a stretch of minutes.** It starts at `s[i]` and lasts `d[i]` minutes, so its minutes are `s[i], s[i] + 1, ..., s[i] + d[i] - 1`. Its **end** in the sense of "first free minute" is `s[i] + d[i]`.
- **The bookings are sorted by start and do not overlap.** `s[i] + d[i] ≤ s[i + 1]`: the next booking starts at the earliest in the first free minute of this one.
- **Bookings can touch.** When `s[i] + d[i] = s[i + 1]`, there is no free minute between them. The border minute belongs to the later booking.
- **A question is 1 minute `t`.** The answer is a booking number from 1 to `n`, or 0.
- **The answer is a number of a booking, not a minute.** The bookings are numbered in the order they are listed, starting from 1.

Sample 1 as a table:

| booking | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| index `i` | 0 | 1 | 2 | 3 | 4 |
| `s[i]` | 10 | 25 | 40 | 70 | 100 |
| `d[i]` | 11 | 1 | 16 | 21 | 31 |
| last minute `s[i] + d[i] - 1` | 20 | 25 | 55 | 90 | 130 |

> **Note:** Read the length carefully. A booking of `d` minutes that starts at `s` does **not** hold minute `s + d`. A booking of 1 minute from minute 25 holds only minute 25. Write the last minute as `s + d - 1`, or test `t < s + d`, and decide once which one you use.

The shape of the solution:

```
read n, q and the bookings -> for each t: find the only booking that could hold t, check it -> print its number or 0
```

### Questions about the input

- How many bookings? **From 1 to 10^5.**
- How many questions? **From 1 to 10^5.** So `n · q` can be `10^10`: checking every booking for every question is too slow.
- How big are the minutes? **Up to 10^9.** A minute, a start and `s + d` all stay at most `10^9 + 1`, which fits in a 32-bit `int` (the limit is 2147483647). Indexes are below 10^5, and `mid = lo + (hi - lo) / 2` keeps the habit anyway.
- Can a booking last 1 minute? **Yes,** `d[i] = 1`. Then it holds only minute `s[i]`.
- Can a question come before the first booking or after the last one? **Yes.** The answer is 0.

### Questions about the output

- How many lines? **1 per question, `q` lines.**
- What are the possible values? **0 to `n`.** 0 means free.
- Can 2 bookings hold the same minute? **No.** So each minute has at most 1 answer.

## Coming Up With The Solution

Let's answer some minutes by hand.

**Example 1:** Sample 1, minute `t = 60` → `0`.

**Why this example?** The minute is between 2 bookings. The booking that "comes closest" from the left, booking 3, is already over. A solution that finds the right booking but forgets to check its end prints 3 here.

**Example 2:** Sample 1, minute `t = 90` → `4`.

**Why this example?** Minute 90 is the very last minute of booking 4 (`70 + 21 - 1 = 90`). The minute after, 91, is free. This is where `t < s + d` and `t <= s + d` part ways: here both say yes, but at minute 91 only the correct one says no.

**Example 3:** Sample 2, bookings `(0, 1)`, `(5, 5)`, `(999999999, 2)` and the minutes `4` and `10` → `0` and `0`.

**Why this example?** Booking 2 holds the minutes 5 to 9. Minute 4 is 1 minute before it starts, and minute 10 is 1 minute after it is over. Both are free. Minute 10 is exactly `s + d`, the classic off-by-one.

**Example 4:** Sample 3, touching bookings `(1, 3)`, `(4, 3)`, `(7, 1)` and the minutes `3` and `4` → `1` and `2`.

**Why this example?** Booking 1 holds 1 to 3, booking 2 holds 4 to 6. There is no free minute between them. Minute 4 is `s + d` of booking 1, but it is not free: it belongs to booking 2. The answer must come from the booking that started last, not from "the booking just before".

Let's work Example 1 by hand, starting from booking 1. The question is minute 60:

- booking 1 starts at 10. 10 ≤ 60, so it has started. Its last minute is 20 < 60, so it is over.
- booking 2 starts at 25 ≤ 60. Last minute 25: over.
- booking 3 starts at 40 ≤ 60. Last minute 55: over.
- booking 4 starts at 70 > 60. It has not started yet, and neither has any booking after it.

So no booking holds minute 60, and the answer is 0.

Observations:

- **The bookings split into 2 groups for any minute `t`:** those that started by `t` (`s[i] ≤ t`) and those that start after `t`. Because the starts increase, the first group is a prefix of the list.
- **A booking that starts after `t` can never hold `t`.** Its first minute is later.
- **Among the bookings that started by `t`, only the last one can still be running.** Every earlier one is over before the next one starts, and the next one started by `t`, so the earlier one was over by `t`.
- **So there is exactly 1 candidate:** the last booking with `s[i] ≤ t`. Check whether `t < s[i] + d[i]`. If yes, it is the answer; if no, or if there is no candidate, the answer is 0.

**A wrong turn first.** The lessons so far searched for a value: "find `x` in a sorted list". So the hand writes "the first booking whose start is at least `t`", a lower bound. On Example 2, minute 90, the first start that is at least 90 is 100, booking 5. It does not hold minute 90, so the answer comes out 0. **But this gives the wrong answer!** The booking that holds minute 90 started at 70, before 90. A booking that holds `t` started at `t` or earlier, so the search must look on the left side of `t`, not the right. The lower bound finds the right booking only when `t` is exactly a start minute. **Lesson: before writing a search, say in words which element you need and on which side of the target it lies. "The last start at or before `t`" is a last true, not a first true.**

**A second wrong turn.** Someone now finds the last booking with `s[i] ≤ t` correctly and prints its number straight away. On Example 1, minute 60, that is booking 3. **But this gives the wrong answer!** Booking 3 started by minute 60, but it ended at minute 55. Being the last to start does not mean still running. **Lesson: the search finds the only candidate. The candidate still has to pass the check.**

**A third, smaller one.** With the end check in place, someone writes `t <= s[i] + d[i]`. On Example 3, minute 10, the candidate is booking 2 (`s = 5`, `d = 5`), and `10 <= 10` says yes. **But this gives the wrong answer!** Minute 10 is the first free minute after booking 2. **Lesson: `s + d` is the first minute after the booking. The test is `t < s + d`, strict.**

### Brute force

The plain way walks the book for each question:

```
for each question t:
    ans = 0
    for i = 0 .. n - 1:
        if s[i] > t: stop        (no later booking can hold t)
        if t < s[i] + d[i]: ans = i + 1, stop
    print ans
```

It is clearly correct: it looks at the bookings in order of start, stops as soon as a booking holds `t`, and stops when the bookings start after `t`.

How slow is it? A question late in the season walks almost the whole book. With `n = q = 10^5` that is up to `10^10` steps. In our hardest tests (5.5 · 10^4 bookings and 7.5 · 10^4 questions, all at minutes after the last booking starts) it is about `4.1 · 10^9` steps, and the C++ version takes more than 3 seconds against a 1 second limit.

Where is the waste? The brute force checks "has this booking started by `t`?" for every booking, 1 at a time. But that answer is yes, yes, yes, ..., then no, because the starts are sorted. A predicate that flips once does not need a walk.

### Optimal

**Step 1: find the candidate with a last true.** The predicate is `s[i] <= t`. It is true for a prefix of the bookings. We want the last index where it is true. With the closed template: if `s[mid] <= t`, then `mid` is a candidate, and a later one may exist, so save `mid` and go right. Otherwise go left.

```
lo = 0, hi = n - 1, idx = -1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if s[mid] <= t: idx = mid, lo = mid + 1
    else: hi = mid - 1
```

The default `idx = -1` means "no booking has started by minute `t`", which happens when `t` is before the first start.

**Step 2: check the candidate.** If `idx >= 0` and `t < s[idx] + d[idx]`, the answer is `idx + 1` (bookings are numbered from 1). Otherwise the answer is 0.

Let's run Example 1 by hand, minute 60, with the starts `10 25 40 70 100`:

- `lo = 0`, `hi = 4`, `mid = 2`. `s[2] = 40 <= 60`: true. Save `idx = 2`, `lo = 3`.
- `lo = 3`, `hi = 4`, `mid = 3`. `s[3] = 70 <= 60`: false. `hi = 2`.
- `lo = 3 > hi = 2`: stop. `idx = 2`, booking 3.

Check: `60 < 40 + 16 = 56`? No. The answer is 0.

Now minute 90:

- `mid = 2`: `40 <= 90`, true, `idx = 2`, `lo = 3`.
- `lo = 3`, `hi = 4`, `mid = 3`: `70 <= 90`, true, `idx = 3`, `lo = 4`.
- `lo = 4`, `hi = 4`, `mid = 4`: `100 <= 90`, false, `hi = 3`.
- stop with `idx = 3`, booking 4.

Check: `90 < 70 + 21 = 91`? Yes. The answer is 4.

And minute 25:

- `mid = 2`: `40 <= 25`, false, `hi = 1`.
- `lo = 0`, `hi = 1`, `mid = 0`: `10 <= 25`, true, `idx = 0`, `lo = 1`.
- `lo = 1`, `hi = 1`, `mid = 1`: `25 <= 25`, true, `idx = 1`, `lo = 2`.
- stop with `idx = 1`, booking 2. Check: `25 < 25 + 1 = 26`? Yes. The answer is 2.

Notice the `<=` in the predicate. Minute 25 is exactly the start of booking 2, and booking 2 must count as "started by minute 25". With `<` the search would stop at booking 1, which is over, and print 0.

On Example 4, the touching bookings, minute 4: the starts are `1 4 7`. The last start `<= 4` is 4, booking 2, and `4 < 4 + 3` holds. Booking 1 is never even the candidate, so the question "does the border minute belong to the earlier booking?" never comes up. The search answers it by itself.

**A picture that helps.** Draw the season as a long line of minutes and the bookings as bars on it, left to right, with gaps between some of them. Put a pin at minute `t`. Walk left from the pin: the first bar start you meet belongs to the candidate. Either the pin is inside that bar, or the bar ended before the pin and the pin stands in a gap. There is no third case, because bars never overlap, and no bar to the right of the pin can reach back to it. The binary search is just a fast way to "walk left from the pin" without looking at every bar.

**The same search from the other side.** The ends are sorted too: since `s[i] + d[i] ≤ s[i + 1]`, the last minutes `s[i] + d[i] - 1` increase as well. So you could also search for the **first** booking whose last minute is `>= t` (a first true), and then check that it has started, `s[i] <= t`. On Example 1, minute 60, the first last minute `>= 60` is 90, booking 4, and its start 70 is after 60, so the answer is 0 again. Both ways find the only booking that could hold `t`; they just come at it from opposite sides. We use the start version because the question "who started last?" is easier to say out loud, and because the end check `t < s + d` keeps the half-open length in 1 place.

**C++.**

```cpp
int lo = 0, hi = n - 1, idx = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (s[mid] <= t) {
        idx = mid;
        lo = mid + 1;
    } else {
        hi = mid - 1;
    }
}
int ans;
if (idx >= 0 && t < s[idx] + d[idx]) ans = idx + 1;
else ans = 0;
```

**Java.**

```java
int lo = 0, hi = n - 1, idx = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (s[mid] <= t) {
        idx = mid;
        lo = mid + 1;
    } else {
        hi = mid - 1;
    }
}
int ans;
if (idx >= 0 && t < s[idx] + d[idx]) ans = idx + 1;
else ans = 0;
```

The check `idx >= 0` comes first so that `s[idx]` is never read with `idx = -1`. In Java that read would throw an exception; in C++ it would read outside the vector, which is undefined behaviour and may print anything.

**Why is it correct?** Let `j` be the last index with `s[j] <= t`. Every index after `j` has `s[i] > t`, so those bookings start after minute `t` and cannot hold it. Every index before `j` has `s[i] + d[i] <= s[i + 1] <= ... <= s[j] <= t`, so those bookings are over by minute `t`. Only booking `j` is left, and it holds `t` exactly when `s[j] <= t < s[j] + d[j]`; the first half is true by the choice of `j`. If no `j` exists, every booking starts after `t`, and the answer is 0. The search finds `j` by the invariant of the last-true template: every index left of `lo` is known to satisfy `s[i] <= t`, every index right of `hi` is known not to, and `idx` is the largest true index seen so far.

> **Note:** The library can find the candidate too. In C++, `upper_bound(s.begin(), s.end(), t) - s.begin()` is the number of starts that are `<= t`, so the candidate index is that minus 1. In Python it is `bisect_right(s, t) - 1`. Both are the same last true. Writing the loop yourself is still worth it once, because the next problems ask for searches the library does not have.

**Complexity boxes.** The brute force is O(n) per question, O(n · q) in all. O(log n) per question is the natural target for "find a position in a sorted list". Could we go lower? If all the questions were known in advance, we could sort them and sweep the bookings and the questions together: O(q log q) for the sort and then O(n + q) for the sweep. But the questions here come in a fixed order and the output must follow it, and the binary search is already fast enough.

## Writing The Solution

The code is short once the candidate idea is clear. Sanity checks first:

- Is the predicate `s[mid] <= t`, with `<=`, so that a booking that starts exactly at `t` counts?
- After a true, does the search save `mid` and go right (`lo = mid + 1`)?
- Is the default `idx = -1`, for a minute before every booking?
- Is `idx >= 0` checked before `s[idx]` is read?
- Is the end test `t < s[idx] + d[idx]`, strict?
- Is the printed number `idx + 1`, not `idx`?

**About the input size.** The largest tests have about 5.5 · 10^4 bookings and 7.5 · 10^4 questions, close to 900 KB of input, and the stated limits allow 10^5 of each. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`), and both collect the output in 1 string and print it once.

**Test it against the brute force.** Generate random books with small minutes: lengths from 1 to 4 and gaps of 0, 1 or 3 minutes, so that touching bookings, 1-minute bookings and 1-minute gaps all appear. Ask about every minute from 0 to a little past the last booking, and compare with the walk. With small minutes every border case is hit in a few runs: `t = s`, `t = s + d - 1`, `t = s + d`, and a minute before the first booking. Random minutes up to 10^9 would almost never land on a border, and the off-by-one would pass.

**What the bugs look like on the samples.** Each wrong turn shows up on a sample, which is why the samples were chosen this way. The off-by-one `t <= s + d` prints `1 0 2 2 3` on Sample 2: the fourth line, minute 10, should be 0. The lower-bound search prints `2 0 0` on Sample 1: it gets minute 25 right only because 25 is exactly the start of booking 2, and it misses minute 90, which is inside booking 4. The missing end check prints `2 3 4` on Sample 1: minute 60 gets booking 3. If your output matches 1 of these, you know which line to fix.

[[code-tabs]]

The C++ and Java code match line by line: read the bookings into 2 arrays, then for each minute run the search and the check, and append 1 line. The Python code is the same program and writes the expected outputs. The C version builds the output in 1 buffer with `sprintf`, and the JavaScript version reads every number at once.

## Testing / Reflection

Let's run the code on Sample 1. For each minute we watch the search narrow down to the last booking that started by then, and then the check.

[[visual:tractor-slot-dry-run]]

For minute 25 the search ends on booking 2, which holds it. For minute 60 it ends on booking 3, which is over, so the answer is 0. For minute 90 it ends on booking 4, which runs until minute 90. The printed lines are 2, 0 and 4.

**Time complexity:** O(n) to read the bookings, and O(log n) per question for the search plus O(1) for the check, so O(n + q · log n). For `n = q = 10^5` that is about `1.7 · 10^6` comparisons, against up to `10^10` for the brute force.

**Space complexity:** O(n) for the 2 arrays.

Interesting observations:

- **For disjoint sorted intervals, a point has at most 1 candidate:** the last interval that starts at or before it. This is the key fact, and it needs both "sorted" and "disjoint".
- **The search and the check are 2 separate jobs.** The search only uses the starts. The check only uses 1 booking. Keeping them apart keeps each one simple, and each bug lives in 1 place.
- **A last true is the mirror of a first true.** "The last start `<= t`" is "1 before the first start `> t`", which is why `upper_bound - 1` gives the same index.
- **Half-open ends are easier.** Storing a booking as "start and first free minute" (`s` and `s + d`) makes the test `s <= t < s + d` and makes touching bookings fit together with no special case.
- **The default value is a real answer.** `idx = -1` is what the search reports for a minute before every booking, and the code turns it into 0.

How we tested it:

- The brute force, walking the book, checked every small test.
- Minutes exactly at `s`, at `s + d - 1`, at `s + d` and at `s - 1` of random bookings catch every off-by-one at the ends.
- Touching bookings check that the border minute goes to the later booking.
- Books of 1-minute bookings check `d = 1`.
- Minutes before the first booking check the default `idx = -1`; minutes in gaps catch the missing end check.
- Questions at minutes late in the season, over 5.5 · 10^4 bookings, make the walk far too slow.
- Bookings at minute 0 and at minute 10^9 check the ends of the range.

Common mistakes:

- Searching for the first start `>= t` instead of the last start `<= t`.
- Printing the candidate without checking that it is still running at `t`.
- Testing `t <= s + d`, which gives the first free minute to the booking.
- Using `<` in the search, which skips a booking that starts exactly at `t`.
- Printing the 0-based index instead of the booking number.
- Reading `s[idx]` when `idx = -1`.

Related problems in this chapter: `rate-card-on-date` (the same last true on dates, with no end to check), `last-affordable-day` (a last true on a sorted price list) and `farthest-stop-on-pass` (a last true on prefix sums).

Interview follow-ups:

- **What if bookings can overlap?** Then a minute can have several bookings, and the last start `<= t` may be over while an earlier, longer booking is still running. You need more structure, such as a prefix maximum of the ends, or an interval tree, or a sweep over sorted questions.
- **What if bookings are added and cancelled between questions?** Keep them in a balanced tree keyed by start: `std::map` with `upper_bound` and one step back in C++, `TreeMap.floorEntry(t)` in Java. Each operation is O(log n).
- **What if the mechanic asks for the next free minute at or after `t`?** If `t` is free, it is `t`. Otherwise jump to `s + d` of the candidate; if the next booking starts exactly there, keep jumping. Precompute, for each booking, the end of its run of touching bookings so the jump is O(1).
- **What if the question is how many minutes are booked between `a` and `b`?** Use prefix sums of the lengths, with 2 binary searches for the bookings cut by `a` and `b`, and add the partial pieces.
- **What if minutes go up to 10^18?** Use `long long` / `long` for every minute and for `s + d`, which could otherwise overflow. The search itself does not change.

**Revision card:** candidate = last true of `s[i] <= t` (save `mid`, go right; default -1); answer = `idx + 1` if `idx >= 0` and `t < s[idx] + d[idx]`, else 0; O(log n) per question; never search for the first start `>= t`, never skip the end check, and never let the minute `s + d` count as booked.

**For sorted, disjoint intervals, never search for the interval directly: search for the last one that started, and then ask that one question of it.**
