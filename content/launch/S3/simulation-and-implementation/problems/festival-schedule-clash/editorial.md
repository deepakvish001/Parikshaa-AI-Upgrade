## Problem

**Events are booked in halls with a start and an end time, both minutes inclusive, and an event whose end is before its start runs past midnight. Print every clash block (minutes when 2 or more events share a hall), sorted by hall and start, and the hall with the most busy minutes.**

```
Input:
5
1 18:00 20:30
1 20:00 21:00
2 23:30 00:30
2 00:15 01:00
1 21:00 21:00

Output:
3
1 20:00 20:30
1 21:00 21:00
2 00:15 00:30
1 181
```

In hall 1, the first 2 events share 20:00 to 20:30. The second event ends at 21:00 and the third is exactly the minute 21:00, so they share that 1 minute: the end is inclusive. In hall 2, the first event runs from 23:30 past midnight to 00:30, and the second event starts at 00:15, so they share 00:15 to 00:30. Hall 1 is busy from 18:00 to 21:00, which is 181 minutes, and hall 2 only 91 minutes. So the busiest hall is hall 1.

This problem is about reading the statement exactly. The algorithm is a counter per minute. The hard part is the rules around it: inclusive ends, events that cross midnight, blocks that must not wrap around, the order of the output, and the tie rule for the busiest hall. Each one is a line of code that is easy to get slightly wrong.

## Understand The Problem

Let's not jump to code. First let's write every rule of the statement as a checklist.

1. A time `HH:MM` is minute `60 · HH + MM` of the day, a number from 0 (00:00) to 1439 (23:59).
2. An event covers its start minute, its end minute and every minute between them. Both ends are **inclusive**. An event from 21:00 to 21:00 covers exactly 1 minute.
3. If the end is before the start, the event **crosses midnight**. It covers the start to 23:59, and 00:00 to the end. The timetable is the same every day, so the minutes after midnight land on the same daily timetable.
4. A minute of a hall is **busy** if at least 1 event of that hall covers it, and a **clash minute** if at least 2 do.
5. A **clash block** is a maximal run of consecutive clash minutes in 1 hall. Blocks never wrap: a run that reaches 23:59 ends there, and a run from 00:00 is a separate block.
6. Print the number of blocks, then each block as `hall start end`, sorted by hall and then by start. Then print the hall with the most busy minutes and that number. On a tie, the smallest hall number wins.

> **Note:** Rules 2 and 3 are where the statement differs from the usual habit. In most code, ranges are half-open, `[start, end)`. Here the end minute belongs to the event. An event from 10:00 to 10:00 is 1 minute long, not 0.

### Questions about the input

- How many events? **Up to 5 · 10^4.** An O(n²) comparison of all pairs is about 1.25 · 10^9 pairs when they share 1 hall, which is too slow.
- How many halls? **Hall numbers are from 1 to 1000.** A day has 1440 minutes, so 1000 halls times 1440 minutes is about 1.4 · 10^6 counters. That fits in memory and in time.
- What do times look like? **Always 5 characters, `HH:MM`, from 00:00 to 23:59.** So the hour is the first 2 characters and the minute the last 2.

### Questions about the output

- How many lines? **The number of blocks `C`, then `C` lines, then 1 line.** If there is no clash, `C = 0` and only 2 lines are printed.
- How must times look? **Exactly `HH:MM` with leading zeros,** like `08:05`, not `8:5`.
- Is the output unique? **Yes.** The blocks are fixed by the minutes, their order is fixed by rule 6, and the tie rule fixes the busiest hall.

### The state

For every hall, we want to know how many events cover each of its 1440 minutes. Then every question is easy: a minute with a count of 1 or more is busy, and 2 or more is a clash. So the state is 1 array of 1440 counters per hall. We will fill these counters cleverly, with a difference array, but first let's make sure we understand the rules on examples.

### Corner cases from the statement

Before any code, let's list the inputs where a careless loop could break:

- **Start equal to end.** The event is exactly 1 minute long.
- **End exactly 1 minute before start,** like 10:00 to 09:59. The event crosses midnight and covers the whole day.
- **00:00 to 23:59.** Also the whole day, but it does not cross midnight.
- **2 events where one ends at the minute the other starts.** They clash on that 1 minute.
- **2 events where one ends 1 minute before the other starts.** They touch but do not clash.
- **A clash that runs through midnight.** It is printed as 2 blocks, and the 00:00 block comes first.
- **Only 1 event in a hall.** That hall has no clash at all, but it can still be the busiest.
- **No clash anywhere.** The first line is 0, and the busiest hall is still printed.

## Coming Up With The Solution

Let's work some small cases by hand.

**Example 1:** the sample above.

Hall 1 has the events 18:00 to 20:30, 20:00 to 21:00 and 21:00 to 21:00. The counts in hall 1 are 1 from 18:00 to 19:59, 2 from 20:00 to 20:30, 1 from 20:31 to 20:59, 2 at 21:00, and 0 after that. So there are 2 blocks, 20:00 to 20:30 and 21:00 to 21:00. Busy minutes: from 18:00 to 21:00, that is `1260 - 1080 + 1 = 181`.

**Why this example?** It has a 1-minute event, a clash of exactly 1 minute at a shared end, and a midnight event. The block at 21:00 exists only because the end is inclusive. Hall 2's busy time also checks the split: 30 minutes before midnight and 61 after.

**Example 2:**

```
3
3 10:00 09:59
5 00:00 23:59
3 12:00 12:00
```

The first event ends 1 minute before it starts, so it crosses midnight and covers 10:00 to 23:59 and 00:00 to 09:59: the whole day. Hall 5's event also covers the whole day. Hall 3 has a second event at 12:00, so 12:00 is its only clash. Both halls are busy 1440 minutes. The tie goes to the smaller hall: the last line is `3 1440`.

**Why this example?** A whole day can be written in 2 ways, and both must give 1440 minutes. And the busiest halls are tied, so rule 6's tie rule decides.

**Example 3:**

```
4
7 23:00 00:59
7 23:50 00:10
2 08:00 08:00
2 08:01 08:02
```

Both hall 7 events cross midnight. They share 23:50 to 23:59 before midnight and 00:00 to 00:10 after. That is 2 blocks, not 1, because blocks never wrap. Sorted by start, `7 00:00 00:10` comes before `7 23:50 23:59`. In hall 2 the events touch, 08:00 and then 08:01, but share no minute, so there is no clash. Hall 7 is busy 60 minutes before midnight and 60 after, 120 in all.

**Why this example?** It tests 3 rules at once: the split, the "no wrap" rule, and the sort by start. A solution that prints blocks in the order it finds them while walking from the event's start would print 23:50 first.

What do we notice?

- **Every question is about single minutes.** Busy and clash are properties of 1 minute in 1 hall.
- **A day has only 1440 minutes.** So for each hall, we can afford to look at every minute.
- **An event that crosses midnight is just 2 ordinary events,** start to 23:59 and 00:00 to end.

### Brute force

The statement talks about clashes between events, so the first idea is to compare events in pairs. For every hall, and for every 2 events of that hall, find the minutes they share and mark them as clash minutes. Then find the runs of marked minutes.

```
for each hall h:
    for each pair of events (x, y) in h:
        for m in 0..1439:
            if x covers m and y covers m: clash[h][m] = true
```

Here "covers" is rule 2 and rule 3 together: `s <= m <= e` when `s <= e`, else `m >= s or m <= e`.

Why is it correct? A minute is a clash minute when 2 events cover it, and then that pair marks it. A minute covered by at most 1 event is never marked by any pair.

How fast is it? With 5 · 10^4 events in 1 hall there are about 1.25 · 10^9 pairs, and each pair checks 1440 minutes. Even spread over 1000 halls, 50 events per hall give about 1.2 · 10^3 pairs per hall, and 1.7 · 10^9 minute checks in all. Our C++ version took about 4 to 5 seconds on our large tests, against a limit of 1 second.

### Better: paint every minute

Instead of pairs, count. For every event, add 1 to every minute it covers. Then a minute with count 2 or more is a clash, and with 1 or more is busy.

```
for each event (h, s, e):
    for each minute m that the event covers:
        count[h][m] += 1
```

That is at most 1440 steps per event, so at most 5 · 10^4 · 1440 = 7.2 · 10^7 steps. That is fast enough in C++ and Java, and our checker uses this idea. But it still does 1440 steps for a long event, and the splitting of midnight events is done inside the loop, where it is easy to get wrong.

### Optimal

We can add 1 to a whole range in O(1) with a **difference array**. Keep `diff[0..1440]`, all zeros. To add 1 to every minute from `a` to `b`, both inclusive:

```
diff[a]     += 1
diff[b + 1] -= 1
```

After all events, walk the minutes from 0 to 1439 with a running sum. The running sum at minute `m` is `diff[0] + diff[1] + ... + diff[m]`, which is exactly the number of ranges that contain `m`.

Why? A range from `a` to `b` adds 1 to the running sum from minute `a` on, and takes it away again from minute `b + 1` on. So it counts exactly for the minutes `a` to `b`. Every range does this on its own, so the running sum is the number of ranges covering the minute. Note the `b + 1`: that is rule 2, the inclusive end. With `b = 1439`, `b + 1 = 1440`, which is why the array has 1441 slots.

Now the full plan:

1. Parse each time into a minute.
2. For an event with `s <= e`, add the range `s` to `e`. For an event with `e < s`, add 2 ranges: `s` to 1439, and 0 to `e`. That is rule 3.
3. For each hall in increasing order, take the running sum. Count the minutes with a sum of 1 or more: those are the busy minutes.
4. Walk the minutes again and collect each maximal run of sums of 2 or more as a block. Because the walk goes from 0 to 1439 and stops there, blocks never wrap, and within a hall they come out sorted by start.
5. Keep the hall with the most busy minutes. Change it only on a strictly bigger count, so the smallest hall wins a tie, because halls are visited in increasing order.

Can the split make 1 event clash with itself? No. The 2 pieces are `s` to 1439 and 0 to `e`, with `e < s`, so they share no minute. Even the whole-day event 10:00 to 09:59 becomes 10:00 to 23:59 and 00:00 to 09:59, which together cover every minute exactly once. So every event adds exactly 1 to each minute it covers, as the count needs.

Each rule of the checklist has its own line. We write the range update as a small helper with a clear name, `cover(diff, a, b)`, and the time conversions as 2 helpers, `minuteOf("HH:MM")` and `clockOf(m)`. Then the main loop reads like the statement.

Let's run hall 2 of Example 1. The first event is 23:30 to 00:30, so `s = 1410` and `e = 30`. It crosses midnight, so we add the ranges 1410 to 1439 and 0 to 30: `diff[1410] += 1`, `diff[1440] -= 1`, `diff[0] += 1`, `diff[31] -= 1`. The second event, 00:15 to 01:00, adds `diff[15] += 1` and `diff[61] -= 1`. The running sum is 1 for minutes 0 to 14, 2 for 15 to 30, 1 for 31 to 60, 0 for 61 to 1409, and 1 for 1410 to 1439. So there is 1 block, 15 to 30, which is 00:15 to 00:30, and the hall is busy `61 + 30 = 91` minutes.

How fast is it? Each event is O(1), at most 2 ranges. Each hall that has events costs 2 walks of 1440 minutes. In all, O(n + H · 1440), where `H` is the number of halls used, at most 1000. That is under 3 · 10^6 steps.

> **Note:** Only halls that have events take part. A hall with no event has 0 busy minutes, and since there is at least 1 event, some hall has at least 1 busy minute. So an empty hall can never be the busiest, and we do not even need to look at it.

### The tempting wrong turn: an exclusive end

Most range code in C++ and Java is written half-open: `[start, end)`. Loops like `for (i = a; i < b; i++)` and difference arrays with `diff[b] -= 1` are a habit. Here that habit gives:

```
diff[s] += 1
diff[e] -= 1     // wrong: the end minute is part of the event
```

**But this gives the wrong answer!** Every event loses its last minute. In Example 1, hall 1's second event now ends at 20:59 and the 1-minute event at 21:00 covers nothing at all. The block at 21:00 disappears, and the first block becomes 20:00 to 20:29. The busy count of hall 1 drops to 180. Example 3's hall 7 loses 2 minutes at each end of its events. Every answer that touches an end minute is wrong.

> **Note:** Before you write a range update, read the statement for the words "inclusive" or "from ... to ...", and check with the smallest event, start equal to end. It must cover 1 minute.

### The other wrong turns

**Wrong turn 2: not splitting midnight events.** A loop `for (m = s; m <= e; m++)` does nothing when `e < s`. The event silently vanishes. In Example 1, hall 2 loses its first event, so the clash at 00:15 disappears, and its busy count drops to 46. In Example 2, hall 3's whole-day event vanishes.

**Wrong turn 3: comparing all pairs.** It is the brute force: correct, and far too slow with thousands of events in 1 hall.

**Wrong turn 4: busy minutes as a sum of lengths.** Adding up the event lengths counts a shared minute twice. Hall 1 in Example 1 would get `151 + 61 + 1 = 213` instead of 181. Busy means "at least 1 event", so it must be counted per minute.

**Wrong turn 5: wrapping a block past midnight.** Rule 5 says a run that reaches 23:59 ends there. Joining hall 7's runs in Example 3 into "23:50 to 00:10" is a different output, with 1 block instead of 2.

**Wrong turn 6: printing in the wrong order.** Blocks must be sorted by hall and then by start. Collecting blocks event by event, or printing a midnight block's evening part first, breaks the order. Walking each hall's minutes from 0 to 1439, halls in increasing order, gives the right order for free.

**Wrong turn 7: the wrong tie rule.** Updating the best hall with `>=` instead of `>` makes the **largest** hall win a tie. In Example 2 that prints `5 1440` instead of `3 1440`.

**Wrong turn 8: times without leading zeros.** `printf("%d:%d")` prints `0:15` instead of `00:15`. Use `%02d:%02d` in C and C++, `String.format("%02d:%02d", ...)` in Java, and pad with a `0` by hand in JavaScript.

### Parsing and printing times in C++ and Java

In C++, `stoi(t.substr(0, 2)) * 60 + stoi(t.substr(3, 2))` reads `"08:05"` as 485. In C, `scanf("%d:%d", &hh, &mm)` reads the colon as a literal character. In Java, `Integer.parseInt(t.substring(0, 2))` works, and our reference reads the 4 digit characters directly with `charAt`, which is a little faster. All values are small, so `int` is enough everywhere: there is no overflow trap in this problem.

For 1000 halls, a 2D array `int diffs[1001][1441]` in C++ is about 5.8 MB. Make it a global (or `static`) array: as a local variable inside `main` it would sit on the stack, which is often limited to 1 to 8 MB. In Java, `new int[1001][]` with a row allocated only for the halls that appear is simple and saves memory.

## Writing The Solution

The plan is clear. Sanity checks first:

- Is a time parsed as `60 · HH + MM`, and printed back with 2 digits each?
- Does the range update use `b + 1`, so the end minute is included, and does the array have 1441 slots?
- Is an event with `end < start` split into 2 ranges at midnight?
- Is busy counted per minute, not as a sum of lengths?
- Do blocks stop at 23:59, and come out sorted by hall and start?
- Does the best hall change only on a strictly bigger count, halls in increasing order?
- Is the number of blocks printed first, even when it is 0?

[[code-tabs]]

The C++ and Java code match line by line: the same helpers `minuteOf`, `clockOf` and `cover`, the same split, and the same 2 walks over each used hall. C++ keeps the difference arrays in a global 2D array, and Java allocates a row only for halls that appear. Both build the output in 1 buffer and print it once. Python keeps a dictionary from hall to its difference array and uses `itertools.accumulate` for the running sum. JavaScript uses a `Map` of `Int32Array` rows. C reads each time with `scanf("%d:%d")`.

## Testing / Reflection

Let's run the Python reference on a small input with 2 halls.

[[visual:hall-clash-dry-run]]

The input is the 6 events `4 09:00 10:00`, `4 09:30 09:45`, `4 10:00 11:00` and `6 23:59 00:01`, `6 00:00 00:00`, `6 23:59 23:59`. Hall 4 has a clash from 09:30 to 09:45, and another at 10:00, where the first event ends and the third starts: the inclusive end again. Its busy time is 09:00 to 11:00, 121 minutes. Hall 6's first event crosses midnight. It clashes with the 00:00 event and with the 23:59 event, which gives 2 separate blocks, 00:00 and 23:59, printed in order of start. Hall 6 is busy only 3 minutes, so hall 4 is the busiest.

**Time complexity:** O(n + H · 1440), where `H` is the number of halls that have events, at most 1000. The pairwise brute force is O(n² · 1440) in the worst case, and painting every minute is O(n · 1440).

**Space complexity:** O(H · 1440) for the difference arrays, plus the output.

Interesting observations:

- **A small time axis can be indexed directly.** 1440 minutes per hall is tiny, so there is no need for sorting or interval trees.
- **A difference array turns a range update into 2 point updates,** and a running sum turns it back. The `+ 1` on the end is the only place the inclusive rule lives.
- **A wrap-around range is 2 ordinary ranges.** Split it once at the boundary, and the rest of the code never has to know about midnight.
- **Read the output format as carefully as the input.** Leading zeros, the count line printed even when it is 0, and the tie rule for the last line are all part of the answer. A correct count with a wrong format is still a wrong answer.
- **The order of the output can come from the order of the walk.** Walking halls and minutes in increasing order prints the blocks already sorted, with no sort call.

How we tested it:

- The brute force asks every event directly whether it covers each minute, with no split and no difference array, and checked every small test.
- Events that touch, where one ends at the minute another starts, catch an exclusive end.
- Many events around midnight catch a missing split and a block that wraps.
- Whole-day events written as `00:00 23:59` and as `10:00 09:59` check the split at its extreme.
- Ties for the busiest hall check the tie rule.
- Tests with 5 · 10^4 events, in 1 hall or spread over 1000 halls, make the pairwise comparison run out of time.

Common mistakes:

- `diff[e] -= 1` instead of `diff[e + 1] -= 1`.
- No split for `end < start`.
- Busy time as a sum of event lengths.
- A block joined across midnight.
- Blocks printed in the order they are found, not sorted.
- `>=` instead of `>` when picking the busiest hall.
- Times printed without leading zeros.
- A large 2D array as a local variable in C++.

Related problems in this chapter: `parking-gate-log` (a log of entries and exits turned into counts over time) and `signal-cycle-wait` (a daily cycle where times wrap around).

Interview follow-ups:

- **What if times had seconds, 86400 per day?** The same difference array works with 86401 slots per hall. With 1000 halls that is about 8.6 · 10^7 counters, too many, so keep a row only for the halls that appear, or sort the range ends of each hall and sweep them.
- **What if we needed the clashing pairs of events, not the minutes?** Sort each hall's ranges by start and sweep, keeping the ranges that are still open. Each new range clashes with every open range whose end is at least its start. The output itself can be quadratic, so the work is O(n log n + number of pairs).
- **What if events could span several days?** Then a minute can be covered more than once by the same event. Count how many full days it spans, add that to every minute, and split only the rest.

**Revision card:** time `HH:MM` is minute `60 · HH + MM`; both ends inclusive, so `diff[a] += 1`, `diff[b + 1] -= 1` with 1441 slots; `end < start` is 2 ranges, start to 1439 and 0 to end; a running sum gives the cover count; busy is count ≥ 1, clash is count ≥ 2; blocks are maximal runs of clash minutes within 0..1439, found walking halls and minutes in increasing order, so they come out sorted; the busiest hall changes only on a strictly bigger count; print `%02d:%02d`; O(n + H · 1440).

**Turn every time into a minute, split what crosses midnight, include the end, and let 1 running sum per hall answer every question.**
