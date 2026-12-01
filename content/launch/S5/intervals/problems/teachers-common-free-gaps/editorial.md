## Problem

**`k` teachers each have busy periods `[l, r)`. Inside the school day `[S, E)`, print every longest stretch of at least 1 minute when no teacher is busy: first the count, then the windows in time order.**

```text
Input                      Output
2                          2
3 480 840                  660 700
2 480 540 600 660          760 800
1 500 620                  2
2 700 760 800 900          0 10
2 0 100                    20 100
1 10 20
0
```

On the first day the busy periods cover `[480, 660)` without a break (`480 540`, `500 620` and `600 660` overlap), then `[700, 760)` and `[800, 900)`. So the free windows inside `[480, 840)` are `660 700` and `760 800`; the time after 840 is outside the day. On the second day only the first teacher is ever busy, during `[10, 20)`, and the second teacher has no busy period at all: the windows are `0 10` and `20 100`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the most useful question is not about numbers at all: "does it matter **which** teacher is busy?" Think about it before reading on. The answer turns a problem about `k` lists into a problem about one list.

Let's break the statement into its **key parts**:

- There are **`k` teachers**, each with a list of busy periods `[l, r)`.
- One teacher's list is **in time order** and has **no overlaps** (touching is possible).
- Different teachers' periods can **overlap freely**.
- The day is **`[S, E)`**. Busy periods can stick out of the day on either side.
- A free window is a time inside the day when **nobody** is busy, at least **1 minute** long, and **as long as possible**.
- We print the **count** first, then the windows **in time order**; `0` alone if there are none.

Before any logic, let's write the shape of the function we will fill in:

```python
def free_windows(day_start, day_end, busy):
    # busy: all busy periods (l, r) of all teachers, in one list
    # return: the free windows (a, b) inside [day_start, day_end), in time order
    ...
```

Notice the signature already takes **one** list. That is the answer to the question in the note: a minute is free for the meeting only if **no** teacher is busy, so it does not matter who is busy. A minute is blocked as soon as **anyone** is busy. We can pour all periods of all teachers into one bag.

### Questions about the input

- Can a teacher have no busy period? **Yes**, `c` can be 0.
- Is there at least one teacher? **Yes**, `k ≥ 1`.
- Is one teacher's list sorted? **Yes**, and it has no overlaps.
- Are all periods together sorted? **No.** Different teachers interleave.
- Can a period start before `S` or end after `E`? **Yes.** It can even lie completely outside the day.
- How big are the numbers? **From 0 up to `10^6`.**
- How many periods? **Up to `4 · 10^4` in all, and up to `2 · 10^4` teachers in all.**

### Questions about the day

- Can `S` be 0 or `E` be `10^6`? **Yes**, both edges are allowed.
- Is `S < E` always? **Yes**, the day has at least 1 minute.
- Does a period that ends exactly at `S` block minute `S`? **No**: it is busy only up to `S`, not during it.
- Does a period that starts exactly at `E` matter? **No**: minute `E` is already outside the day.

### Questions about the output

- Can there be no window? **Yes**, when the busy periods cover the whole day; print `0`.
- Can the whole day be one window? **Yes**, when nobody is busy inside it.
- Can two windows touch? **No**: between two windows there is always at least one busy minute, otherwise they would be one longer window.
- Can a window have 0 minutes? **No.** A busy period that starts exactly when another ends leaves no free minute between them.

> **Note:** "As long as possible" decides how we print. Without it, `[660, 700)` could also be printed as `[660, 680)` and `[680, 700)`. With it, the windows are unique, which is why a judge can compare our output line by line.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
day [0, 10), 1 teacher, no busy period        ->  1 window: 0 10
```

**Why this example?** The simplest case: nobody is busy, so the whole day is one window. It checks that the code adds the window at the **end** of the day even when there are no periods at all.

```text
day [100, 200), periods 50 120 | 150 160 (teacher 1), 120 150 (teacher 2)   ->  1 window: 160 200
```

**Why this example?** Three things at once. The first period starts **before** the day. Teacher 2's period `120 150` starts exactly when `50 120` ends and ends exactly when `150 160` starts, so there are two "gaps" of zero minutes that must **not** be printed. And the last window runs to the end of the day.

```text
day [0, 50), 1 teacher with 0 1000000         ->  0
```

**Why this example?** One period covers the whole day and much more. There is no window at all, and the code must print just `0`.

We will use the first sample for the hand run. It has overlapping periods from different teachers, a period that ends after the day, two real windows, and a teacher with no periods on the second day.

Some observations:

- Free time for everyone = the day **minus the union** of all busy periods.
- The union of periods is what merging gives us: sort by start, join what overlaps or touches.
- The windows are exactly the **gaps between merged blocks**, plus the gap from `S` to the first block and from the last block to `E`, each cut to the day.

### Brute force

Let's start from index 0 and think the most direct way: look at every minute of the day and ask "is anyone busy now?".

For the first day that means 360 minutes, from 480 to 839. At minute 480 the first teacher is busy. At minute 659 the first teacher is busy (`600 660`). At minute 660 nobody is busy: a window starts. At minute 700 the third teacher becomes busy: the window `[660, 700)` ends. And so on.

```python
free = [True] * (E - S)
for (l, r) in busy:
    for x in range(max(l, S), min(r, E)):
        free[x - S] = False
# then read off the runs of True as windows
```

It is correct. But the work is the **total length** of all busy periods. A day can be `10^6` minutes, and there can be thousands of teachers whose periods each cover most of it. With 2000 teachers that is about `2 · 10^9` minute marks. Too slow in any language.

A second brute force avoids the minute-by-minute walk: cut the day at every `l` and `r`, and for each small piece between two cut points ask all periods whether one covers it. Pieces between cut points are either fully free or fully busy, so this is correct too. But with `4 · 10^4` periods there are up to `8 · 10^4` pieces, and checking each against all periods is about `3 · 10^9` checks. Still too slow, though it makes a fine checker for small tests.

What are the faster boxes we could aim for?

- `O(N log N)`: **sorting** all periods, then one pass.
- `O(N log k)`: the lists are already sorted per teacher, so a **heap** can merge them, like merging `k` sorted lists.
- `O(N)`: only if the periods came fully sorted, which they don't.

### Optimal

Pour all periods into one list and **sort by start**. Now walk once, keeping one number:

- `cur`: every minute from `S` up to `cur` is already known to be busy (or we have already handled it). At the start, `cur = S`.

For each period `(l, r)` in order of `l`:

1. If `l > cur` and `cur < E`, nobody is busy during `[cur, l)`. That is a free window, cut at the end of the day: print `[cur, min(l, E))`.
2. Then the period makes everything up to `r` busy: `cur = max(cur, r)`.

After the loop, if `cur < E`, the time `[cur, E)` is free too.

Why does this find every window, and only real ones? After sorting, when we reach a period that starts at `l > cur`, every period still to come starts at `l` or later. So nobody at all is busy between `cur` and `l`: the window is real. And the window is as long as possible on both sides: on the left, `cur` is the end of the busy time before it (or `S`), and on the right, `l` is the first moment someone is busy again (or we cut at `E`). If `l ≤ cur`, the period starts inside known busy time, so no free minute is between them; it can only push `cur` further.

Why does the **day boundary** need no special case at the start? `cur` starts at `S`. A period that ends before `S` has `l < r ≤ S = cur`, so it opens no window and `max(cur, r)` leaves `cur` at `S`. A period that starts before `S` and ends inside the day has `l < S = cur`, so it opens no window and pushes `cur` to its `r`. Both fall out of the same two lines.

It helps to say what is true at every step, an **invariant**: before we look at a period, every minute in `[S, cur)` is either busy or already printed inside a window, and every window we printed is correct and as long as possible. At the start `cur = S`, and the claim says nothing. Each step keeps it true: a window `[cur, min(l, E))` covers exactly the free minutes before the next busy time, and `cur = max(cur, r)` marks the new busy minutes. When the list ends, every minute in `[cur, E)` is free, because no period is left that could cover it. So the last window finishes the job.

Let's run it by hand from index 0 on the first day. All periods, sorted by start: `480 540 | 500 620 | 600 660 | 700 760 | 800 900`, and `S = 480`, `E = 840`.

```text
period    l > cur?          window printed      cur after
480 540   480 > 480? no     -                   540
500 620   500 > 540? no     -                   620
600 660   600 > 620? no     -                   660
700 760   700 > 660? yes    660 700             760
800 900   800 > 760? yes    760 800             900
end       cur = 900 < 840? no                    -
```

Two windows, `660 700` and `760 800`. The last period ends at 900, after the day, so there is no window at the end.

And the second day: `S = 0`, `E = 100`, one period `10 20` (the second teacher has none).

```text
period    l > cur?          window printed      cur after
10 20     10 > 0? yes       0 10                20
end       cur = 20 < 100? yes                    20 100
```

Two windows: `0 10` and `20 100`.

```python
def free_windows(day_start, day_end, busy):
    busy.sort()
    res = []
    cur = day_start
    for l, r in busy:
        if l > cur and cur < day_end:
            res.append((cur, min(l, day_end)))
        cur = max(cur, r)
    if cur < day_end:
        res.append((cur, day_end))
    return res
```

> **Note:** The test is `l > cur`, strict. If a period starts exactly at `cur`, the minute `cur` is busy, so the "window" `[cur, cur)` has no minutes. With `l >= cur` the code would print lines like `120 120`, which the second sample is built to catch.

Let's check the second sample's first day, the one with touching periods. Day `[100, 200)`, periods sorted: `50 120 | 120 150 | 150 160`.

```text
period    l > cur?          window printed      cur after
50 120    50 > 100? no      -                   120
120 150   120 > 120? no     -                   150
150 160   150 > 150? no     -                   160
end       cur = 160 < 200? yes                   160 200
```

One window, `160 200`. Both zero-length "gaps" (at 120 and at 150) are skipped by the strict test.

### Another fast way: a heap over the teachers

The lists come **sorted per teacher**. Sorting everything again throws that order away. In the spirit of this module, we can instead merge the `k` sorted lists with a **min-heap**:

1. Put the first period of every teacher into a heap, keyed by `l`.
2. Pop the period with the smallest `l`, process it exactly as above (window check, then `cur = max(cur, r)`), and push the next period of the same teacher.

The heap never holds more than `k` periods, so each step is `O(log k)`, and the whole day is `O(N log k)`, where `N` is the number of periods. When `k` is small and `N` is big, this is faster than sorting all `N`. When `k` is close to `N` (many teachers with one period each), it is the same as sorting. Both are fine for our limits; the sort is shorter to write, so the reference uses it.

Here is the heap version on the first day. The heap starts with the first period of each teacher: `480 540` (teacher 1), `500 620` (teacher 2) and `700 760` (teacher 3). Pop `480 540`, push teacher 1's next period `600 660`. Pop `500 620`; teacher 2 has no more. Pop `600 660`; teacher 1 has no more. Pop `700 760`, push `800 900`. Pop `800 900`. The periods come out in the same order as after the full sort, so the windows are the same: `660 700` and `760 800`. The heap never held more than 3 periods.

How big can the answer be? Each window ends where a busy period starts, or at `E`. So there are at most `N + 1` windows for `N` periods. With `N = 4 · 10^4` that is a few hundred kilobytes of output at most, which is why the limits keep `N` there.

Now let's look at some wrong turns, because each one is a mistake learners really make.

**Wrong turn 1: `l >= cur` instead of `l > cur`.** On the touching day it prints `120 120` and `150 150` before `160 200`, three windows instead of one. **Lesson: with half-open periods, a period that starts when the busy time ends leaves no free minute.**

**Wrong turn 2: only the gaps between busy blocks.** Many learners know the "free time between merged intervals" pattern and stop there: they start `cur` at the end of the first period and never add the tail. On the second day of the first sample they print nothing, but `0 10` and `20 100` are both free. A day with no busy period at all would print `0` instead of the whole day. **Lesson: the day's own edges are walls too; the time before the first block and after the last block counts.**

**Wrong turn 3: forget to cut at `E`.** Without `min(l, day_end)` and the `cur < day_end` check, a gap that runs past the end of the day is printed whole, like `[760, 1000)` when the day ends at 840, or a window that lies completely after `E` is printed at all. **Lesson: when the answer must lie inside a range, cut every piece to that range, at both ends.**

**Wrong turn 4: `cur = r` instead of `cur = max(cur, r)`.** On the first day, after `500 620` (cur 620), the period `600 660` is fine either way, but suppose the order were `480 700 | 500 520 | 600 660`: `cur = r` would drop `cur` back to 520 and then print the fake window `520 600`, while the first teacher is busy the whole time. **Lesson: a short period inside a long one must never pull `cur` back.**

**Wrong turn 5: treat each teacher separately and intersect free lists.** Compute each teacher's free windows (the day minus their periods), then intersect the `k` lists two at a time, as in `badminton-both-free-slots`. This is correct, and it is a fine idea. But it builds `k` lists and does `k - 1` intersections, each walking a list of the size of the answer so far. It is more code and, with many teachers, can be slower. **Lesson: "free for all" is the complement of "busy for anyone"; the union of busy periods is usually the shorter road.**

**Wrong turn 6: mark minutes in a big array.** This is the first brute force. It looks fast because each step is tiny, but the number of steps is the total busy length, up to about `2 · 10^9` on our anti tests. **Lesson: when values can be up to `10^6` and there are many long periods, work with the endpoints, not with the minutes between them.**

**Wrong turn 7: sort by end, because the last two problems did.** Take the day `[0, 200)` with the periods `0 100` and `10 20`. Sorted by end, `10 20` comes first. With `cur = 0`, the test `10 > 0` prints the window `0 10`, but the other teacher is busy from minute 0. The pass needs the periods in order of **start**, because a window ends at the next **start**. **Lesson: before you choose the sort key, ask which number the pass compares with `cur`; that number is the key.**

> **Note:** You have now seen three sorts in one chapter: by start for merging and for gaps, by end for the warden's rounds and the net bookings. A useful way to remember it, from the science of learning, is to explain the difference to a friend in two sentences without notes. If you can, you own it; if you can't, re-read the two proofs.

Let's recap what we found:

1. Who is busy does not matter: put all periods of all teachers into one list.
2. Sort by start, keep `cur` (busy up to here, starting at `S`); a period with `l > cur` opens the window `[cur, min(l, E))`; then `cur = max(cur, r)`; finally add `[cur, E)` if `cur < E`.
3. `O(N log N)` with a sort, or `O(N log k)` with a heap over the teachers' sorted lists.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we read `c` periods for **each** teacher, including `c = 0`? **Yes.**
- Do we sort all periods together by start? **Yes.**
- Does `cur` start at `S`, not at the first period? **Yes.**
- Is the window test `l > cur` (strict) and `cur < E`? **Yes.**
- Do we cut the window's end with `min(l, E)`? **Yes.**
- Do we use `max(cur, r)`? **Yes.**
- Do we add the last window `[cur, E)` after the loop? **Yes.**
- Do we print the count, then the windows, and a lone `0` when there are none? **Yes.**

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample. Each frame is one busy period in order of its start: sometimes it first closes a free window that ended where it begins, and then it pushes the busy time `cur` forward.

[[visual:teachers-dry-run]]

### What is the time complexity?

Sorting `N` periods is `O(N log N)` and the pass is `O(N)`. So the time complexity is `O(N log N)` per day, and `O(N log N)` over the input with `N ≤ 4 · 10^4` periods in total. The heap version is `O(N log k)`. Compare with the minute marking, which is the total busy length, up to about `2 · 10^9`.

### What is the space complexity?

The list of all periods is `O(N)`, and the answer has at most `N + 1` windows. Besides those, only `cur`: `O(1)` extra. The heap version keeps at most `k` periods in the heap.

### Interesting observations

- "Free for everyone" is the complement of "busy for someone". Turning an **and over teachers** into an **or over periods** removed the teachers from the problem.
- This is the merge from `mess-stove-total-minutes` with the output turned inside out: there we printed the blocks, here we print the holes between them.
- The day boundary is handled by starting `cur` at `S` and cutting at `E`, not by extra `if`s for periods that stick out. Good starting values often remove special cases.
- The heap version is the "merge `k` sorted lists" pattern from the priority-queue chapter. Interval problems and heaps meet often: whenever several sorted streams of intervals must be combined in time order.
- The answer would be the same if two teachers were merged into one person with both lists. That is another way to see that teachers don't matter, only periods do.

### Common mistakes

- `l >= cur`: prints zero-minute windows when periods touch.
- Forgetting the window before the first period or after the last one.
- Not cutting windows to `[S, E)`.
- `cur = r` instead of `cur = max(cur, r)`.
- Reading the input wrongly when a teacher has `c = 0` (the line is just `0`).
- Marking minutes one by one.
- Sorting by end instead of start: a long period that started earlier is seen too late, and a fake window appears before it.
- Keeping the teachers apart in the code when they could be merged into one list: more code, more places for bugs, and no gain.

### Edge cases our tests check

Teachers with no periods; a day with no busy minute (one window, the whole day); a day fully covered (answer `0`); periods that touch across teachers (no zero-length windows); periods that start before `S`, end after `E`, or lie completely outside the day; days at the very edges, `S = 0` and `E = 10^6`; and 2000 teachers with long periods, where marking minutes takes about `2 · 10^9` steps.

> **Note:** A good habit for interval answers: after you print windows, check two things by eye on a small case. Do neighbouring windows have a busy minute between them? Does every window have `a < b`? Both checks catch most bugs in this problem.

### Interview follow-ups

- "Find only the longest common free window." Keep the best `b - a` during the pass.
- "The meeting needs `d` minutes: print the earliest start." Return the first window with `b - a ≥ d`.
- "A meeting is fine if at most one teacher is busy." Now the count of busy teachers matters, not just "anyone". You need a sweep that counts active periods, as in `tv-room-k-viewers-minutes`.
- "Teachers send their lists one by one, and after each list you must print the current windows." Keep the windows as a clean list and intersect it with each new teacher's free time, as in `badminton-both-free-slots`.
- Related problems in this chapter: `mess-stove-total-minutes` (merge into blocks), `badminton-both-free-slots` (common time of two clean lists) and `tv-room-k-viewers-minutes` (time covered by at least `k` periods).

**Reflection links a new idea to an old one: free time common to everyone is just the gaps of a merge; once you notice that "nobody busy" ignores who is busy, the many lists collapse into the single list you already know how to merge.**
