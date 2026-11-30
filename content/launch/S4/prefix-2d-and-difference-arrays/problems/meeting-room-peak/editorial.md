## Problem

**There are `n` room bookings. Booking `s e` keeps 1 room in use from minute `s` up to, but not including, minute `e`. Find the largest number of rooms in use at the same minute, and the first minute it happens.**

```
Input:
4
1 4
2 6
4 7
4 5

Output:
3 4
```

At minutes 0 to 6 the rooms in use are `0 1 2 2 3 2 1`. The largest is 3, at minute 4: the bookings `2 6`, `4 7` and `4 5`. The booking `1 4` has already ended at minute 4, so it does not count. We print `3 4`.

## Understand The Problem

Let's not jump to code. Let's first pin down which minutes a booking uses, because the whole problem hangs on that.

A booking `s e` uses the minutes **`s, s + 1, ..., e - 1`**. It uses minute `s`. It does **not** use minute `e`. This is a **half-open interval**, written `[s, e)`: the square bracket means "included", the round one "not included". It is how real timetables work. A class "from 10:00 to 11:00" leaves the room free at 11:00 for the next class. So the booking uses exactly `e - s` minutes, and `e - s ≥ 1` because `s < e`.

The rooms in use at minute `t` are the number of bookings with **`s ≤ t < e`**. We want the largest such number over all minutes, and the smallest `t` where it is reached.

Now the details that decide the output:

- **Back-to-back bookings do not overlap.** `10 20` and `20 30` never share a minute. At minute 20 only the second one is in use. 1 room is enough for both.
- **Bookings come in any order.** The input is not sorted by start.
- **Ties go to the first minute.** If the peak is reached at several minutes, we print the smallest one.
- **The answer is at least 1.** There is at least 1 booking, and it uses at least 1 minute.
- **We print 2 numbers:** the peak, then its first minute.

The shape of the solution, before we know it:

```
read the bookings -> rooms in use at every minute -> keep the largest (first on ties) -> print it and its minute
```

> **Note:** Whenever a problem has intervals, ask "is the end included?" before anything else. Write the answer next to the statement as `[s, e]` or `[s, e)`. Many wrong answers on interval problems are not wrong ideas but a wrong guess about 1 end.

### Questions about the input

- How many bookings? **From 1 to 5 · 10^4.**
- How large are the minutes? **From 0 to 10^6.** A start can be 0, an end can be 10^6.
- Can a booking last 0 minutes? **No.** `s < e`, so it lasts at least 1 minute.
- Are the bookings sorted? **No.** Any order.
- Can 2 bookings be the same? **Yes.** Then they need 2 rooms during those minutes.

### Questions about the output

- Is there always an answer? **Yes.** At least 1 room is in use at minute `s` of any booking.
- What is the largest possible peak? **`n`,** when every booking shares a minute.
- Can several outputs be right? **No.** The tie rule fixes the minute.

Short questions, but each one changes the code: the array size `10^6 + 1`, the index of the minus mark, and the comparison for ties.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** bookings `1 4`, `2 6`, `4 7`, `4 5` → `3 4`.

**Why this example?** At minute 4 one booking ends and 2 others start. If we get the end wrong, we see 4 rooms there instead of 3. It has a clear single peak and only 7 minutes, so we can draw all of it.

**Example 2:** bookings `10 20`, `20 30`, `30 40` → `1 10`.

**Why this example?** It is a chain of hand-overs. Each booking ends exactly when the next starts, so 1 room is enough. The peak 1 is reached at every minute from 10 to 39, and the tie rule picks 10, the first. It also does not start at minute 0.

**Example 3:** bookings `0 3`, `1 3`, `5 9`, `6 8` → `2 1`.

**Why this example?** The peak 2 is reached in 2 separate places: minutes 1 and 2, and minutes 6 and 7. The first minute of the first place, 1, must win.

Let's start from minute 0 on Example 1 and count by hand. For each minute, we ask every booking "are you using a room now?":

- Minute 0: no booking has started. 0 rooms.
- Minute 1: `1 4`. 1 room.
- Minute 2: `1 4` and `2 6`. 2 rooms.
- Minute 3: `1 4` and `2 6`. 2 rooms.
- Minute 4: `2 6`, `4 7`, `4 5`. The booking `1 4` does not use minute 4. 3 rooms.
- Minute 5: `2 6` and `4 7`. The booking `4 5` has ended. 2 rooms.
- Minute 6: `4 7`. 1 room.

The largest is 3, first at minute 4. That is the brute force in words.

Observations:

- **The count changes only at a start or an end.** Between 2 such events, the same bookings are running.
- **So the peak is always reached at some start minute.** The count can only go up at a start. The first minute of the peak is therefore one of the `s` values.
- **Each booking adds 1 to a block of minutes, `s` to `e - 1`.** That is a range update, just like painting planks of a fence, with the end moved by the half-open rule.
- **We only need the counts after all bookings are known.** No question is asked in between, so a difference array fits.

### Brute force

The plain way checks every minute against every booking.

```
T = the largest e
best = 0, at = 0
for t = 0 to T - 1:
    rooms = number of bookings with s <= t < e
    if rooms > best: best = rooms, at = t
print best, at
```

This is clearly correct: it computes the rooms at every minute that any booking can use, and the `>` keeps the first minute on ties.

How slow is it? It looks at up to `T = 10^6` minutes, and for each one it checks all `n = 5 · 10^4` bookings. That is up to `10^6 · 5 · 10^4 = 5 · 10^10` checks. Even fast C++ does about 10^9 simple steps per second, so this is far too slow for a 1 second limit. On small tests it is a fine checker, and it is our `brute.py`.

There is a smarter brute force: check only the start minutes, since the peak is at one of them. That is `n · n = 2.5 · 10^9` checks, still too slow. We need to stop asking every booking about every minute.

> **Note:** A brute force of the form "for every point, look at every interval" is O(points × intervals). When both are large, the fix is usually to turn each interval into 2 events and process the events once.

### Optimal

The waste is that a booking of 500 000 minutes is asked 500 000 times "are you running?", and the answer only changes twice: at `s` and at `e`. So let's record only those 2 changes.

Walk along the time line from minute 0, holding a counter `cur` = "rooms in use now". A booking `s e` **takes** a room at minute `s` and **gives it back** at minute `e`. Minute `e` is already free, so the room comes back exactly at `e`:

```
d[s] += 1      // from minute s on, 1 more room in use
d[e] -= 1      // from minute e on, that room is free again
```

Then 1 walk gives the counts:

```
cur = 0
for t = 0 to T - 1:
    cur = cur + d[t]       // cur is now the rooms in use during minute t
```

**Why does the running sum give the rooms?** At minute `t`, `d[0] + d[1] + ... + d[t]` adds +1 for every booking with `s ≤ t` and -1 for every booking with `e ≤ t`. What is left is the bookings with `s ≤ t` and `e > t`, that is, `s ≤ t < e`. Those are exactly the bookings that use minute `t`.

Compare this with painting a fence, where a range `l r` includes plank `r`. There the minus mark goes to `r + 1`, the first plank not painted. Here the first minute not used is `e` itself. **The rule is the same in both problems: the minus mark goes on the first element outside the range.** Only the meaning of the input differs. With half-open input `[s, e)`, that element is `e`.

The size of `d`: `e` can be 10^6, so `d` needs boxes `0` to `10^6`, that is **`10^6 + 1` boxes**. Our references use `T + 1` boxes, where `T` is the largest `e` in the input. The walk goes over minutes `0` to `T - 1`, because no booking uses minute `T` or later.

The peak and its first minute come from the same walk:

```
if cur > best: best = cur, at = t
```

Starting `best` at 0 is safe here, unlike in many "maximum" problems, because counts are never negative and the true peak is at least 1. So the first real count above 0 always replaces it.

Let's walk Example 1. The bookings write:

- `1 4`: `d[1] += 1`, `d[4] -= 1`.
- `2 6`: `d[2] += 1`, `d[6] -= 1`.
- `4 7`: `d[4] += 1`, `d[7] -= 1`.
- `4 5`: `d[4] += 1`, `d[5] -= 1`.

```
t:     0  1  2  3  4   5   6   7
d[t]:  0  1  1  0  1  -1  -1  -1
cur:   0  1  2  2  3   2   1
```

Look at `d[4]`: -1 from `1 4` and +1 twice, from `4 7` and `4 5`, so it is +1. One room comes back and 2 are taken at the same minute, so the count goes from 2 to 3. The best grows at minute 1 (to 1), minute 2 (to 2) and minute 4 (to 3). We print `3 4`.

Example 2 shows the tie rule. The marks are `d[10] = +1`, `d[20] = -1 + 1 = 0`, `d[30] = -1 + 1 = 0`, `d[40] = -1`. The running sum is 1 at every minute from 10 to 39. The best becomes 1 at minute 10. Every later minute has the same count, not a **larger** one, so `at` stays 10.

**Why is it correct?** For every minute `t` from 0 to `T - 1`, the running sum is exactly the number of bookings with `s ≤ t < e`, as shown above. No booking uses a minute at or after `T`, so the peak is among these minutes. The walk visits them in increasing order, and `best` is replaced only by a strictly larger count, so at the end `best` is the peak and `at` is the first minute it is reached.

Now the tempting wrong turns.

The first is to treat `e` as part of the booking and write `d[e + 1] -= 1`. That is exactly right for the fence problem, so it is easy to carry over. On Example 1 it makes the booking `1 4` still count at minute 4, and the program prints `4 4`. **But this gives the wrong answer!** On Example 2 it is even clearer: at minute 20, `10 20` still counts and `20 30` has started, so it sees 2 rooms and prints `2 20`, although 1 room is enough for the whole day. The lesson: the "+1" in `r + 1` is not a fixed part of the trick. It comes from "the first element outside", and you have to work that out from how the input is written.

The second wrong turn is `>=` instead of `>`. It finds the same peak, so it looks harmless. On Example 2 it prints `1 39`, the last minute with 1 room, and on Example 3 `2 7`. The statement asks for the first minute. When a problem has a tie rule, the comparison operator is part of the answer.

The third wrong turn is to sort the starts and count how many bookings have started so far. Sorting feels like progress, and the count does go up at every start. But nothing ever comes down. The count reaches `n` at the last start, and the program prints `n` and that minute: `4 4` on Example 1, `3 30` on Example 2. A booking that has ended must give its room back. That is the -1 at `e`, and it cannot be skipped.

> **Note:** If you sort events instead of using an array, sort the ends and the starts together, and at the same minute handle the ends first. That is the half-open rule written as a sort order. With a difference array you get it for free, because `d[e] -= 1` and `d[s] += 1` at the same minute simply add up.

**C++: the difference array on the time line.**

```cpp
vector<int> d(T + 1, 0);
for (int j = 0; j < n; j++) {
    d[bs[j]] += 1;
    d[be[j]] -= 1;
}
int cur = 0, best = 0, at = 0;
for (int t = 0; t < T; t++) {
    cur += d[t];
    if (cur > best) { best = cur; at = t; }
}
cout << best << " " << at << "\n";
```

Here `bs` and `be` hold the starts and ends, read in a first pass that also finds `T`, the largest end.

**Java: the same with `int[]`.**

```java
int[] d = new int[T + 1];
for (int j = 0; j < n; j++) {
    d[bs[j]] += 1;
    d[be[j]] -= 1;
}
int cur = 0, best = 0, at = 0;
for (int t = 0; t < T; t++) {
    cur += d[t];
    if (cur > best) { best = cur; at = t; }
}
System.out.println(best + " " + at);
```

The counts never pass `n = 5 · 10^4` and the minutes never pass 10^6, so `int` is safe everywhere. You can also skip finding `T` and simply make `d` of size `10^6 + 1`; the walk over 10^6 minutes is still fast.

## Writing The Solution

If the example and the 2 marks are clear, this part is short. Sanity checks first:

- Is the minus mark at `e`, not `e + 1`, because minute `e` is already free?
- Does `d` have a box for `e = T`, that is `T + 1` boxes?
- Does the walk add `d[t]` before it compares?
- Is the comparison `>`, so ties keep the first minute?
- Does the walk start at minute 0, since a booking may start there?

[[code-tabs]]

All 5 programs read the bookings, write 2 marks per booking, then walk the minutes once with a running sum and keep the first minute of the largest count. Java reads the input with the `In` reader, because 10^5 numbers through `Scanner` would be slow. JavaScript uses an `Int32Array`, which starts filled with 0.

## Testing / Reflection

Let's run the code on Example 1 and watch 4 bookings turn into 8 marks, and the marks into room counts.

[[visual:rooms-dry-run]]

Each booking changes only 2 boxes of `d`. The walk turns them into the counts `0 1 2 2 3 2 1`. The best grows 3 times, and the last growth is at minute 4, with 3 rooms.

**Time complexity:** O(n + T), where `T ≤ 10^6` is the largest end. Writing the marks is O(n), and the walk is O(T). That is about 10^6 steps, against 5 · 10^10 for the brute force.

**Space complexity:** O(n + T): `T + 1` boxes for `d`, and the bookings themselves while we find `T`.

Interesting observations:

- **The same trick serves closed and half-open ranges.** Only the position of the minus mark moves: `r + 1` for `[l, r]`, `e` for `[s, e)`. Both are "the first element outside".
- **A peak always starts at a start.** Counts go up only at starts, so the first minute of the peak is some `s`.
- **The peak is the number of rooms you need.** With `best` rooms you can always place every booking, by giving each new booking any room that is free. This is why the manager's question and ours are the same.
- **Starting the maximum at 0 is fine here,** because counts are never negative and the true peak is at least 1.

How we tested it:

- The brute force, which counts the bookings at every minute, checked every small test.
- Chains of back-to-back bookings, in several parallel lanes, catch `d[e + 1]`.
- Tests where the peak plateau is long, or happens twice, catch `>=`.
- Almost every test has bookings that end, which catches counting the starts only.
- Bookings that start at minute 0, end at minute 10^6, or are all the same, check both ends of the time line and the largest peak `n`.
- Bookings given out of order check that nothing depends on sorting.

Common mistakes:

- Treating the end as included and writing `d[e + 1] -= 1`.
- Using `>=` and printing the last minute of the peak.
- Counting starts only, so the count never comes down.
- Making `d` only `10^6` boxes long, so `e = 10^6` writes past the end.
- Walking from minute 1 and missing a peak at minute 0.

Related problems in this chapter: `paint-the-fence-layers` (the same marks on closed ranges, with a count at the end), `bus-route-boarding` (marks weighted by passengers), `festival-lights-on` (ranges on a time line again), and `remove-one-booking-max-free` (bookings again, where you may cancel 1 of them).

Interview follow-ups:

- **What if the minutes go up to 10^18?** An array of that size is impossible. Make 2 events per booking, `(s, +1)` and `(e, -1)`, sort them with ends before starts at the same minute, and sweep. That is O(n log n).
- **What if you must also say which room each booking gets?** Sort the bookings by start, and keep the free rooms in a min-heap of "free from minute"; give each booking any room that is free at its start. The number of rooms used equals our peak.
- **What if each booking needs `c` rooms?** Write `d[s] += c` and `d[e] -= c`. If `c` can be large, use 64-bit counts.
- **What if the question is the total number of minutes when at least 1 room is in use?** Walk the same running sum and count the minutes where `cur > 0`.
- **What if bookings arrive one by one and the manager asks for the peak after each one?** The difference array can no longer wait until the end. That needs a segment tree with range add and range maximum, later in the course.

**Revision card:** half-open `[s, e)`: `d[s] += 1`, `d[e] -= 1`; walk `t = 0..T - 1` with `cur += d[t]`; replace `best` only on `cur > best`. O(n + T).

**Before writing the 2 marks, decide where the range really ends: the minus mark goes on the first element outside, which is `e` itself for half-open time and `r + 1` for closed ranges.**
