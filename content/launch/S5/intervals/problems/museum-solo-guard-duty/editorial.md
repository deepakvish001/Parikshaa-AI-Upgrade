## Problem

**Each of `n` shifts `g l r` puts guard `g` in the room during `[l, r)`. A guard's own shifts never overlap, but they may touch. Solo duty is time with exactly one guard in the room. Print the total solo time, the guard with the most solo time (the smallest number on a tie, `-1 0` if there is none) with that time, and the longest unbroken stretch in which one and the same guard is alone. There are up to `3 · 10^4` shifts, times go up to `10^6`, and guard numbers go up to `10^5`.**

```text
Input        Output
4            24 1 14 10
1 0 10
2 5 20
1 20 30
3 25 26
```

Guard 1 is alone from minute 0 to 5. From 5 to 10, guards 1 and 2 are together. Guard 2 is alone from 10 to 20, a stretch of 10 minutes. At minute 20, guard 2 leaves and guard 1 comes back, so guard 1 is alone from 20 to 25. Then guard 3 joins for one minute. Then guard 1 is alone again from 26 to 30. The total is `5 + 10 + 5 + 4 = 24`. Guard 1 has `5 + 5 + 4 = 14` solo minutes and guard 2 has 10, so guard 1 is the best. The longest unbroken stretch is guard 2's 10 minutes.

## Understand The Problem

Let's not jump to code. A good habit is to understand the problem with a small system first. Then the mistakes have fewer places to hide.

"Exactly one" sounds like a small change from the question "how many guards are in the room". But it brings two new questions. The first is **who** the one guard is. The second is when a guard's lonely time **continues** and when it **breaks**. Most wrong answers to this problem come from these two questions, not from the sweep itself.

> **Note:** In an interview, ask four things before you write anything for a "time covered by exactly one interval" problem. Do you need the total, the owner, or the longest piece? If the same person's two intervals touch, is that one piece? What do I print if nobody is ever alone? Can one person's intervals overlap each other? Here the answers are: all three, yes, print `-1 0` for the best guard, and no.

Let's break the statement into its **key parts**:

- A shift is **half-open**, `[l, r)`. The guard is in the room at minute `l` and has left when minute `r` starts. So a shift `[0, 10)` covers 10 minutes, and a shift `[10, 15)` can follow it with no overlap.
- **Solo duty** is time with **exactly one guard** in the room. Zero guards does not count. Two or more guards does not count.
- A guard's own shifts **never overlap**. So the number of shifts on duty at any moment is also the number of guards on duty.
- There are **three answers**: the total, the best guard with that guard's time, and the longest solo stretch.
- On a tie for the best guard, the **smallest number** wins. If there is no solo time at all, the best guard is **`-1`** with time **`0`**.
- A solo stretch **continues** across a minute `x` where the same guard ends one shift and starts the next one. It **breaks** when another guard is alone instead, or nobody is in the room, or a second guard joins.

Before any logic, let's write the shape of the function we will fill in:

```python
def solo_duty(shifts):
    # shifts: list of (g, l, r); guard g is in the room during [l, r)
    #         one guard's shifts never overlap (they may touch)
    # return: (total, best_guard, best, longest)
    #   total:      minutes with exactly one guard in the room
    #   best_guard: guard with the most such minutes, smallest number on a tie, -1 if none
    #   best:       that guard's solo minutes (0 if none)
    #   longest:    the longest unbroken stretch of one and the same guard alone
    ...
```

We do not know what goes inside yet. But we know the input, the output and the size of the data. We can even guess the kind of algorithm: it will read the shifts, go through time in some order, and keep a few numbers.

### Questions about the input

- How many shifts? **1 to `3 · 10^4`.** This is small enough for a sort, and too big for a method that compares every shift with every other piece of time.
- What times? **0 to `10^6`**, and always `l < r`. A shift is never empty.
- What guard numbers? **1 to `10^5`**. Not all numbers are used, and a number can appear in many shifts.
- Can two shifts of the same guard overlap? **No.** They may touch.
- Can two different guards have exactly the same shift? **Yes.** Then neither of them is alone during it.
- Are the shifts sorted? **No.** The register can list them in any order.

### Questions about the method

- May we look at every minute? **Yes, it is correct.** There are at most `10^6` minutes. For each minute we must know who is in the room. We will come back to this idea.
- May we look only at the times where something happens? **Yes.** Between two neighbouring starts or ends, the set of guards in the room does not change. We call each such stretch a **piece**.
- For each piece, do we need the whole list of guards on duty? **No.** We only need to know whether there is exactly one, and if so, which one.

### Questions about the output

- How big can the total be? **At most `10^6`**, the whole day. It fits in an `int`.
- How big can one guard's time, or the longest stretch, be? Also at most `10^6`.
- Is there always a best guard? **No.** If two guards always work together, or the room is never watched by just one guard, there is no solo time. Then the best guard is `-1`.
- Is the longest stretch ever larger than the total? **No.** One stretch is part of the total. With no solo time, it is 0.
- Is the longest stretch ever larger than the best guard's time? **No.** A stretch belongs to one guard, so it is part of that guard's solo time. It can be much smaller, as we will see.

### Questions about the order of work

- If we walk the pieces from left to right, can we update all three answers as we go? **Yes.** The total and each guard's time just add up. The longest stretch needs one more number: how long the current stretch is, and whose it is.
- When does the current stretch end? **At the first piece that is not solo for the same guard.** That piece is either not solo at all, or solo for another guard.
- Can a piece have length zero? **Not if we handle all events of one minute together.** This turns out to be the key to the rule "the same guard continues". We will see why in a moment.

> **Note:** These questions are short, but each answer changes the solution. "Can one guard's shifts overlap?" decides if we can add guard numbers. "Do touching shifts join?" decides how we cut the events. Ask them out loud, even if the statement seems clear.

### Turning the story into numbers

Let's draw the first sample on a time line. Each row is one shift. The bottom row says how many guards are in the room, and who, when there is only one:

```text
minute     0    5    10   15   20   25   30
g1 [0,10)  [---------)
g2 [5,20)       [--------------)
g1 [20,30)                     [---------)
g3 [25,26)                          [)
on duty    1(g1) 2   1(g2)     1(g1)21
                                    ^^ minute 25: two guards; from minute 26: guard 1 alone
```

Look at minute 20. Guard 2 leaves at the same moment guard 1 arrives. If we looked at the room "between" those two events, we would see either nobody or two guards, depending on which event we handle first. But no real moment has nobody or two guards there. At every moment from 20 on, guard 1 is alone. This is why all events at one minute must be applied together before we look at the room.

Look also at minute 25 to 26. Guard 3 visits for a single minute. In that minute two guards are in the room, so it is not solo. It cuts guard 1's afternoon into two stretches, `[20, 25)` and `[26, 30)`. Guard 1's total still gets both, 5 and 4. But the longest stretch cannot join them. A short visit like this is what makes the "total of a guard" and the "longest stretch" different numbers. Our tests have many such visits.

### Two words we will use

- A **piece** is a stretch of time between two neighbouring event times. Inside one piece, the set of guards in the room is fixed.
- A **stretch** is a run of one or more neighbouring solo pieces that belong to the same guard. A stretch is what the accounts office wants us to measure.

Pieces are about the data. Stretches are about the answer. Keeping the two words apart will help us in the proof later.

## Coming Up With The Solution

Let's look at some small examples first. Each one is chosen to catch a wrong idea. After each, we will say why we chose it.

```text
shifts 2 [0,5), 2 [5,9), 7 [9,14), 4 [16,18), 7 [18,22)   ->  20 2 9 9
```

**Why this example?** It is the second sample. Guard 2 works two touching shifts, so guard 2 is alone without a break from 0 to 9, which is one stretch of 9. At minute 9, guard 2 hands over to guard 7, so a new stretch starts. Guards 2 and 7 both end with 9 solo minutes, and the smaller number, 2, is printed. A solution that breaks the stretch at minute 5 prints a longest stretch of 5. A solution that keeps the larger number on a tie prints guard 7. This example also has a gap, `[14, 16)`, where nobody is in the room.

```text
shifts 1 [0,10), 2 [5,20), 3 [8,12)   ->  13 2 8 8
```

**Why this example?** The guard who arrives last leaves before the older guard. At minute 10 guard 1 leaves. At minute 12 guard 3 leaves, and guard 3 arrived after guard 2. From 12 to 20, guard 2 is alone. A solution that remembers "the guard who arrived last" thinks guard 3 is the lone one after minute 12, even though guard 3 has already left. The lone guard must be found from who is still there, not from the order of arrivals.

```text
shifts 3 [0,5), 4 [0,5)   ->  0 -1 0 0
```

**Why this example?** Two guards are always together. There is no solo time at all. The best guard must be printed as `-1`, not as guard 0 and not as guard 3.

```text
shifts 8 [0,100), 9 [40,60)   ->  80 8 80 40
```

**Why this example?** Guard 8 is alone twice, in `[0, 40)` and in `[60, 100)`, with guard 9 in between. Guard 8's total is 80, but the longest unbroken stretch is only 40. The total of a guard and the longest stretch are different questions, and this input shows it with the smallest numbers.

```text
shifts 1 [0,6), 2 [3,6), 2 [6,12)   ->  9 2 6 6
```

**Why this example?** This is the tricky edge case. Three things happen at minute 6: guard 2 leaves, guard 1 leaves, and guard 2 arrives again. Whatever order we take, there is a moment in the middle of the three events where the count is wrong. The real room at minute 6 has one guard, guard 2. Also notice that guard 2 is alone from 6 to 12, but the stretch is 6 and not 9: from 3 to 6, guards 1 and 2 were together, so guard 2's lone time cannot join with it. The solo total is `3 + 6 = 9`: guard 1 alone for 3 minutes and guard 2 alone for 6.

We now have five examples. Which one will we use to build the solution? We want one that is not too small and not too big, so it fits in our head. It should have a different guard alone at different times, an overlap, a handover, and a short visit. The first sample has all of these: two guards that overlap, an exact handover from guard 2 to guard 1 at minute 20, and a one-minute visit from guard 3. It also has an answer where the best guard and the longest stretch belong to different guards. We will use it to walk through the ideas, and we will use the others to test them.

Let's write down what we notice:

- Between two neighbouring event times, the guards in the room do not change. The day falls into **pieces**.
- In each piece we need two numbers: **how many** guards are in the room and, if it is one, **which** guard.
- The "how many" is the lesson's sweep: `+1` at every start, `−1` at every end, and a running sum.

Now the "which". The first idea that comes to mind is: when the count drops to one, the lone guard is the one who arrived last. Let's try it on the second example, `1 [0,10), 2 [5,20), 3 [8,12)`. Guard 1 leaves at minute 10 and guard 3 leaves at minute 12, so from 12 to 20 only guard 2 is in the room. But the last arrival was guard 3, so this idea gives those 8 minutes to guard 3 and prints `13 3 8 8`.

**But this gives the wrong answer!** The right answer is `13 2 8 8`. "The one who arrived last" can be a guard who has already gone home. We need a number that every arrival *and* every departure changes.

- The "which" can be found with a second running number: the **sum of the numbers** of the guards in the room. We add `g` when guard `g` arrives and subtract `g` when guard `g` leaves. When exactly one guard is in the room, this sum is that guard's number.
- We must read all `n` shifts, so `O(n)` is the floor. The events must be in time order, and sorting them gives `O(n log n)`.

The sum is a small trick, and it is worth understanding well. We do not keep a list of who is in the room. We keep only two numbers, `count` and `idsum`. When `count = 1`, the room has one guard, and the sum of a one-member set is that member. When `count` is 2 or more, `idsum` is some number that means nothing, but we never read it then. This works because a guard's own shifts never overlap, so the same guard is never counted twice at the same time. If shifts could overlap, `count` would count shifts instead of guards.

### What does the size tell us?

Let's use the constraints. We have `n ≤ 3 · 10^4` shifts and times up to `10^6`.

- `O(n^2)` is `9 · 10^8` for the shifts alone. With the pieces it is more, about `1.8 · 10^9`. This is too slow, especially in Python.
- `O(n log n)` is about `3 · 10^4 × 15 = 4.5 · 10^5` steps for the shifts, and about `10^6` for the `6 · 10^4` events. This is very fast.
- `O(T)` with `T = 10^6` is a million steps. It is also fast, but it depends on the size of the time axis, not on `n`.
- A **hash map or array by guard number** is `O(1)` per update, and the guard numbers go up to `10^5`, so an array of `10^5 + 1` numbers is small.

Which box will we use? An `O(n log n)` sort of events, or an `O(T)` walk over minutes. We do not decide yet. We try ideas first.

> **Note:** Do not decide which observation helps before you have seen all of them. Write down every complexity box that could match the limits. A problem often has two good answers, and the second one can be easier to code.

### Brute force

The first correct idea cuts the day at every start and every end. For each piece, it asks every shift whether the shift covers the piece:

```python
def solo_duty(shifts):
    xs = sorted(set(x for g, l, r in shifts for x in (l, r)))
    solo = {}
    total = longest = run_len = 0
    run_g = None
    for j in range(len(xs) - 1):
        a, b = xs[j], xs[j + 1]                     # one piece [a, b)
        on = set(g for g, l, r in shifts if l <= a and b <= r)
        if len(on) == 1:
            (w,) = on
            total += b - a
            solo[w] = solo.get(w, 0) + b - a
            run_len = run_len + (b - a) if run_g == w else b - a
            run_g = w
            longest = max(longest, run_len)
        else:
            run_g, run_len = None, 0
    if total == 0:
        return 0, -1, 0, 0
    best = max(solo.values())
    return total, min(w for w in solo if solo[w] == best), best, longest
```

Our `brute.py` does exactly this. Let's run it by hand on the first sample, from index 0. The distinct times are `0, 5, 10, 20, 25, 26, 30`, so there are six pieces:

- `[0, 5)`: the shifts that cover it: `1 [0,10)`. One guard, guard 1. The total becomes 5, `solo[1] = 5`, the run is `(1, 5)`.
- `[5, 10)`: `1 [0,10)` and `2 [5,20)`. Two guards. The run is reset.
- `[10, 20)`: only `2 [5,20)`. Guard 2. The total becomes 15, `solo[2] = 10`, the run is `(2, 10)`, and `longest = 10`.
- `[20, 25)`: only `1 [20,30)`. Guard 1. The total becomes 20, `solo[1] = 10`, a new run `(1, 5)`.
- `[25, 26)`: `1 [20,30)` and `3 [25,26)`. Two guards. The run is reset.
- `[26, 30)`: only `1 [20,30)`. Guard 1. The total becomes 24, `solo[1] = 14`, a new run `(1, 4)`.

The result is `24 1 14 10`, as expected.

Notice what the brute force does well. It never has a piece of length zero, because `xs` has no repeated times. A guard's touching shifts give two neighbouring pieces with the same lone guard, and the stretch continues. All the delicate rules are right for free, because the list `xs` was built as a set.

But each piece looks at every shift. There are up to `2n − 1 = 59999` pieces and `3 · 10^4` shifts. That is about `1.8 · 10^9` checks. This work grows with the square of the number of shifts: each time we double the shifts, the time becomes about four times larger. Our slow program `wrong-scan-shifts.py` is this loop, and at `3 · 10^4` shifts it is far too slow, especially in Python.

What is wasted? From one piece to the next, only the shifts that start or end at the boundary change. All the other shifts give the same answer to "do you cover this piece?" as before. The brute force asks them again anyway.

### Better

The wasted work gives us the next idea. We should not ask every shift about every piece. Instead we should let each shift tell us once when it starts and once when it ends. A cheap way to do this is a **difference array over time**.

The times go up to `10^6`, so we can afford one cell for every minute. We keep two arrays of size `10^6 + 2`:

- `cnt[m]`: add 1 at the start minute `l` and subtract 1 at the end minute `r`.
- `sm[m]`: add `g` at `l` and subtract `g` at `r`.

Then we walk the minutes from 0 to `10^6 − 1` with running sums `c` and `s`. At minute `m`, we add `cnt[m]` to `c` and `sm[m]` to `s`. Now `c` is the number of guards in the room during minute `m`, and `s` is the sum of their numbers. If `c == 1`, the guard is `s`, and this minute is one minute of solo duty for guard `s`. The stretch logic is easy: if the previous minute was solo for the same guard, the run grows by 1. Otherwise it starts again at 1. A minute that is not solo resets the run.

```text
cnt, sm = arrays of size 10^6 + 2, all zeros
for each shift (g, l, r): cnt[l] += 1; cnt[r] -= 1; sm[l] += g; sm[r] -= g
c = 0, s = 0, total = 0, longest = 0, run_g = -1, run_len = 0
for m in 0 .. 10^6 - 1:
    c += cnt[m]; s += sm[m]
    if c == 1:
        total += 1; solo[s] += 1
        if run_g == s: run_len += 1 else: run_g = s; run_len = 1
        longest = max(longest, run_len)
    else:
        run_g = -1; run_len = 0
```

There are no pieces here, so there are no zero-length pieces. Every minute is one unit, and a minute is either solo for a guard or it is not. This is why the idea is so safe. Touching shifts of one guard just cancel in `cnt[m]` and `sm[m]`.

We wrote this version in Python and checked it against the reference. It gave the same answer on the samples and on the boundary relay test with 30000 shifts, where both print `991932 33456 36616 435`. It took about 0.3 seconds in Python, because the walk is a plain loop over a million minutes.

The costs are `O(n + T + G)` time, with `T = 10^6` and `G = 10^5`, and about `2 × 10^6` numbers of memory. The array `sm` needs 64-bit values, because a sum of many guard numbers can pass `2^31`. So the arrays take about 4 MB for `cnt` and 8 MB for `sm`, in C++. That is small.

So why not stop here? Two reasons. The first is that the walk does a million steps even when the register has only three shifts. On the first sample the plain sweep needs 8 events (7 distinct times), and this one needs a million minutes. The second reason is that it uses the size of the time axis. If a future register uses seconds, `T` is `10^9`, and the arrays do not fit. The sweep over events does not care: its cost depends on `n`. It does the same job and visits only the times where something happens.

> **Note:** A difference array is a good "better" step when the coordinates are small. Many interview problems about intervals give small times on purpose, or large times to push you to sort the events. When you see large coordinates, think "coordinate compression": keep only the times where something changes. That is the next step.

### Optimal

Turn every shift into two **events**: `(l, +g)` and `(r, −g)`. Sort the events by time. Walk them, keeping `count` and `idsum`. Handle **all events with the same time together** before you look at the piece that starts there:

```text
events = for each shift (g, l, r): (l, +g) and (r, -g); sort by time
count = 0, idsum = 0, total = 0, longest = 0, run_g = -1, run_len = 0
i = 0
while i < number of events:
    t = time of event i
    while event i has time t:            # apply EVERY event at time t
        count += 1 if it is an arrival else -1
        idsum += its signed guard number
        i += 1
    if no events are left: stop
    length = time of event i - t          # the piece [t, next time)
    if count == 1:
        who = idsum
        total += length; solo[who] += length
        if run_g == who: run_len += length
        else:            run_g = who; run_len = length
        longest = max(longest, run_len)
    else:
        run_g = -1; run_len = 0
best guard = smallest g with the largest solo[g] > 0, or -1 if every solo[g] is 0
```

Why must all events at the same time be applied first? Only then is every `length` positive, and every piece we look at is a real stretch of time. We will see a wrong version of this idea soon, and we will count what goes wrong.

This also means that the order of events **within** one time does not matter. Arrivals and departures at minute `t` are all applied before the piece `[t, next)` is read. The lesson's end-before-start rule was needed for **peaks**, because there the code read the running sum after each event. Here we read it once per time, so we need no rule inside a time.

Why is the best guard chosen as "smallest number among the largest"? We scan the guard numbers from 1 upward and update only when `solo[g]` is **strictly** larger than the best so far. The first guard to reach the largest value keeps it, and that is the smallest number. We start the best at `−1` with time 0 and update only on a positive time. So the answer stays `−1 0` when there is no solo time at all.

Let's run it by hand on the first sample, from index 0. The sorted events are:

```text
time   0    5    10   20         25   26   30
event  +1   +2   -1   -2, +1     +3   -3   -1
```

```text
time  apply        count  idsum  piece      length  solo?     who  total  run (who, len)  longest
0     +1           1      1      [0, 5)     5       yes       1    5      (1, 5)          5
5     +2           2      3      [5, 10)    5       no        -    5      (-, 0)          5
10    -1           1      2      [10, 20)   10      yes       2    15     (2, 10)         10
20    -2, +1       1      1      [20, 25)   5       yes       1    20     (1, 5)          10
25    +3           2      4      [25, 26)   1       no        -    20     (-, 0)          10
26    -3           1      1      [26, 30)   4       yes       1    24     (1, 4)          10
30    -1           0      0      (no more events)
```

At time 20, both events are applied before the piece is read. `count` goes `1 → 0 → 1`, but we look only at the final 1. `idsum` goes `2 → 0 → 1`, so the lone guard is 1. The stretch changes owner from guard 2 to guard 1, so it starts again at length 5. At time 26, guard 3 leaves and guard 1 is alone again, but the stretch is new, because the two-guard piece `[25, 26)` broke it.

The per-guard times are `solo[1] = 5 + 5 + 4 = 14` and `solo[2] = 10`. The best guard is 1 with 14. The output is `24 1 14 10`, as expected.

Now the second sample:

```text
time  apply        count  idsum  piece      length  solo?  who  run (who, len)  longest
0     +2           1      2      [0, 5)     5       yes    2    (2, 5)          5
5     -2, +2       1      2      [5, 9)     4       yes    2    (2, 9)          9
9     -2, +7       1      7      [9, 14)    5       yes    7    (7, 5)          9
14    -7           0      0      [14, 16)   2       no     -    (-, 0)          9
16    +4           1      4      [16, 18)   2       yes    4    (4, 2)          9
18    -4, +7       1      7      [18, 22)   4       yes    7    (7, 4)          9
22    -7           0      0      (no more events)
```

At time 5, guard 2's two shifts touch. The stretch continues and grows to 9. At time 9, the room keeps one guard, but the guard changes from 2 to 7, so a new stretch starts. The totals are `solo[2] = 9`, `solo[4] = 2` and `solo[7] = 5 + 4 = 9`. Guards 2 and 7 tie at 9, and guard 2 wins. The total is `9 + 5 + 2 + 4 = 20`. The output is `20 2 9 9`.

Now the tricky edge case, where three events share minute 6:

```text
time  apply          count  idsum  piece      length  solo?  who  total  run (who, len)  longest
0     +1             1      1      [0, 3)     3       yes    1    3      (1, 3)          3
3     +2             2      3      [3, 6)     3       no     -    3      (-, 0)          3
6     -2, -1, +2     1      2      [6, 12)    6       yes    2    9      (2, 6)          6
12    -2             0      0      (no more events)
```

At minute 6, the events are applied in the order `-2, -1, +2`. After the first, `count` is 1 and `idsum` is 1. After the second, `count` is 0. After the third, `count` is 1 and `idsum` is 2. Only the last state is a real room. If we had read the room after the first event, we would have thought that guard 1 was alone. That would be a false room, with a piece of length zero. Here the wrong in-between states happen to cost nothing, because guard 2 was not alone before minute 6, so there was no stretch to break. On the second sample they do cost something (Wrong way 1). In general, a stretch can only survive a minute with two events of the same guard, never a minute with three events: a third guard leaving means the lone guard was not alone before, and one arriving means it is not alone after. By applying the three events together, we see only the real room: guard 2. Solo totals are `solo[1] = 3` and `solo[2] = 6`, the best guard is 2, and the output is `9 2 6 6`.

One more run, on the example with guards 8 and 9, because it separates the two "longest" ideas:

```text
time  apply   count  idsum  piece        length  solo?  who  run (who, len)  longest  solo[8]
0     +8      1      8      [0, 40)      40      yes    8    (8, 40)         40       40
40    +9      2      17     [40, 60)     20      no     -    (-, 0)          40       40
60    -9      1      8      [60, 100)    40      yes    8    (8, 40)         40       80
100   -8      0      0      (no more events)
```

Guard 8 collects 80 solo minutes, but in two stretches of 40, because guard 9's visit in the middle resets the run. The output is `80 8 80 40`. A solution that keeps the run going across a non-solo piece, "because the same guard comes back", prints 80 as the longest stretch. That is wrong, because for twenty minutes guard 8 was not alone.

And the shortest case, two guards with no solo time: events `+3, +4` at minute 0 and `-3, -4` at minute 5. After minute 0, `count = 2`, so the piece `[0, 5)` is not solo. After minute 5 there are no events left. `total` stays 0, every `solo[g]` stays 0, and the final scan prints `0 -1 0 0`.

### A longer day, end to end

The samples are small. Let's also run one busier day, to see all the rules work together. The register has six shifts:

```text
shifts  4 [0,8), 9 [3,6), 4 [8,11), 2 [11,15), 9 [13,18), 5 [15,18)
```

There are three exact handovers here: guard 4 ends and starts again at minute 8, guard 4 hands over to guard 2 at minute 11, and guard 2 hands over to guard 5 at minute 15, while guard 9 is still in the room. Let's run the sweep:

```text
time  apply        count  idsum  piece      length  solo?  who  total  run (who, len)  longest
0     +4           1      4      [0, 3)     3       yes    4    3      (4, 3)          3
3     +9           2      13     [3, 6)     3       no     -    3      (-, 0)          3
6     -9           1      4      [6, 8)     2       yes    4    5      (4, 2)          3
8     -4, +4       1      4      [8, 11)    3       yes    4    8      (4, 5)          5
11    -4, +2       1      2      [11, 13)   2       yes    2    10     (2, 2)          5
13    +9           2      11     [13, 15)   2       no     -    10     (-, 0)          5
15    -2, +5       2      14     [15, 18)   3       no     -    10     (-, 0)          5
18    -9, -5       0      0      (no more events)
```

The per-guard times are `solo[4] = 3 + 2 + 3 = 8` and `solo[2] = 2`. The total is 10, the best guard is 4 with 8, and the longest stretch is 5: guard 4's `[6, 8)` joined with `[8, 11)`, because guard 4's own shifts touch at minute 8. The output is `10 4 8 5`, and the brute force and the reference agree.

Look at what the three wrong programs print on this day. The last-arrived program prints `10 4 6 3`: at the piece `[8, 11)` the last arrival is guard 4 again, so it is fine there, but at `[6, 8)` the last arrival is guard 9, who has already left, and guard 4 loses 2 minutes of solo time. The event-by-event program prints `10 4 8 3`: the total and the best guard are right, but the touch at minute 8 cuts guard 4's stretch of 5 into 2 and 3. The tie program prints `10 4 8 5`, the right answer, because this day has no tie. A day can hide a bug. This is why a test set needs many different days, and why we keep small examples that target one bug each.

### Why is this right? A proof

The walk looks right on examples, but examples are not proofs. Here is a proof in five small steps. It uses an **invariant**, a fact that is true every time the loop checks it. Then it uses induction over the pieces.

Let `t_1 < t_2 < ... < t_k` be the distinct event times. A "real" guard `g` is **in the room at minute `m`** if one of its shifts has `l ≤ m < r`.

**Claim 1. The room is constant inside a piece.** Take the piece `[t_j, t_{j+1})`. No shift starts or ends strictly inside it, because every start and end is some `t`. A shift with `l ≤ t_j` and `t_{j+1} ≤ r` covers the whole piece. A shift with `r ≤ t_j` or `l ≥ t_{j+1}` covers none of it. There is no third kind, because `l` and `r` are event times. So every minute of the piece has the same set of guards.

**Claim 2. The invariant.** After the inner loop has applied all events with time `t_j`, `count` is the number of guards in the room during `[t_j, t_{j+1})`, and `idsum` is the sum of their numbers.

*Proof by induction on `j`.* Before any event, `count = 0` and `idsum = 0`, and the room is empty (this is the base: nothing has started). Suppose the claim holds after time `t_{j-1}`, so the two numbers describe the room in `[t_{j-1}, t_j)`. Going from that room to the room in `[t_j, t_{j+1})` changes it exactly at time `t_j`. Each shift that starts at `t_j` adds its guard, and each shift that ends at `t_j` removes its guard. A shift that ends at `t_j` was covering `[t_{j-1}, t_j)`, so its guard was in the old room, and subtracting `g` is correct. A shift that starts at `t_j` was not covering the old piece, so adding it is correct. Because the guard's own shifts never overlap, a guard is never added twice without being removed in between, so the room is a set and `count` counts guards, not shifts. The loop adds `+1, +g` for every start and `−1, −g` for every end at time `t_j`, and nothing else. So the new `count` and `idsum` describe the new room. ∎

One more point: it does not matter in what order the events at `t_j` are applied. Addition is commutative, so the final values are the same. Only the final values are read.

**Claim 3. When `count = 1`, `idsum` is the guard.** By Claim 2, `idsum` is the sum of the numbers of the guards in the room, and there is exactly one guard. The sum of one number is that number.

**Claim 4. The three answers are right.**

- The *total* is the number of minutes with exactly one guard. Claim 1 and Claim 2 give each piece a count, so the total is the sum of the lengths of the pieces with `count = 1`. That is what the loop adds. The minutes outside `[t_1, t_k)` have nobody in the room, so they are not solo.
- The *time of guard `g`* is the sum of the lengths of the pieces whose lone guard is `g`, by Claim 3. That is what the loop adds to `solo[g]`.
- The *longest stretch.* A stretch is a maximal run of neighbouring solo pieces with the same lone guard. Two neighbouring pieces `[t_{j-1}, t_j)` and `[t_j, t_{j+1})` have no gap between them, because the first ends where the second starts, and every piece has positive length (the times `t` are distinct). So the same guard is alone during the whole of both, and the stretch really is unbroken. We now check the three cases for the next piece after a solo piece of guard `w`: it is solo for `w` (the run grows), it is solo for another guard (a new run starts, and the run of `w` has ended), or it is not solo (the run ends). The loop has exactly these cases. By induction on the pieces, `run_len` after each piece is the length of the stretch that ends in that piece, and `longest` is the maximum of all of them. ∎

**Claim 5. The best guard is right.** The final scan goes through guard numbers in increasing order and replaces the best only when `solo[g]` is strictly bigger. So at the end the best value is the maximum of all `solo[g]`. The guard kept is the first one to reach it, which is the smallest number with that value. If the maximum is 0, nothing was replaced and the answer is `−1 0`.

The proof also shows the *only* places where a bug can come in: reading the room before all events at one time are applied (breaks Claim 2's "the room after `t_j`"), reading `idsum` when `count ≠ 1` (breaks Claim 3), treating a stretch wrongly in one of the three cases (breaks Claim 4), and choosing the best guard wrongly (breaks Claim 5). Each of our wrong-answer programs breaks exactly one of these claims; the slow one breaks none, it is only slow. Let's see them.

### Three wrong ways

Good learners keep a list of wrong ideas and why they fail. Here are three, each with the real output of a program that we ran.

**Wrong way 1: look at the room after each event.** This is the most natural change to the sweep. It looks at the state after every event, not after every time. The code `wrong-event-by-event.cpp` does it. On the second sample it prints `20 2 9 5`. The right answer is `20 2 9 9`. The total and the best guard are right, but the longest stretch is 5. What happened? At minute 5 guard 2's first shift ends and the second one starts. The wrong code handles `-2` first. The count drops to 0 and the piece to the next event has length 0. The count is 0, so this piece (of length 0) is not solo, and the run is reset. Then `+2` arrives, and a new run starts at 4. So guard 2's stretch is cut in two: 5 and 4. The same bug on `4 [0,3), 4 [3,6), 4 [6,9)` (one guard with three touching shifts) prints `9 4 9 3` instead of `9 4 9 9`.

The lesson is in Claim 2: the room is only defined after *all* events of one time are applied. Between two events of the same minute there is no real room.

**Wrong way 2: the lone guard is the guard who arrived last.** We met this idea in the journey above, where it printed `13 3 8 8` instead of `13 2 8 8`. `wrong-last-arrived.py` is the idea in code. On the first sample it prints `24 1 10 10` instead of `24 1 14 10`: in the last piece `[26, 30)` guard 3 has just left and guard 1 is alone, but the last arrival was guard 3, so the wrong code gives those 4 minutes to a guard who has already gone, and guard 1 only gets `5 + 5 = 10`. The idea is true when guards leave in the reverse order of arrival, like plates on a stack, and wrong in general. The lesson is in Claim 3: a number that only remembers the latest arrival cannot know who is left after a departure. A number that every arrival *and* every departure changes, like a sum, can.

**Wrong way 3: keep `idsum` in 32 bits.** The sum of the guard numbers in the room can be large. With `3 · 10^4` guards in the room and numbers up to `10^5`, it can reach about `3 · 10^9`, which is more than `2^31 − 1 = 2147483647`. We made a test: guards 70001 to 99999 work `[0, 10)` and guard 100000 works `[0, 20)`. That is 30000 shifts. At minute 0, `idsum` is `2550015000`. The right answer is `10 100000 10 10`. We compiled the reference with `int idsum` and ran it with the undefined behaviour checker of the compiler. It stopped with: `signed integer overflow: 95891 + 2147458995 cannot be represented in type 'int'`. Without the checker, the same program printed `10 100000 10 10`, the right answer, on our machine. The number wraps around, and the wrap is consistent, so the sum comes back to a small value when the room shrinks to one guard. But the language does not promise that. A compiler is allowed to assume the overflow never happens, and then anything can happen. So keep `idsum` in 64 bits: `long long` in C and C++, `long` in Java. Python integers have no limit, and JavaScript numbers are exact up to `2^53`, which is far above `3 · 10^9`.

> **Note:** Not every bug shows a wrong answer. Some bugs are only "luck". An overflow that wraps around correctly today is still a bug, and the next compiler or flag can turn it into a real failure. If a number can pass `2^31` by the constraints, write it as 64-bit from the first line.

Two more wrong ideas are small, but they were caught by our tests. The first is the tie rule: take the best guard with `>=` instead of `>`, and a tie goes to the larger number. `wrong-tie-largest-id.java` does it. On the second sample it prints `20 7 9 9` instead of `20 2 9 9`. The second is the empty case: start the best guard at 0 instead of `−1`. `wrong-no-solo-zero.cpp` does it. On two guards with the same shift, it prints `0 0 0 0` instead of `0 -1 0 0`, naming a guard who does not exist.

There is one more wrong turn to think about. It is tempting to end a stretch whenever a **shift** ends, because that is where the event is. But a shift ending is not the same as the guard leaving: the same guard can start the next shift at that very minute. The stretch must end only when the **lone guard changes** or the room **stops being solo**. Grouping events by time and comparing `who` with `run_g` puts the break in exactly the right places, and nowhere else.

### A second view: merge the solo pieces

There is another way to see the answer. First cut the day into pieces, and keep only the solo pieces, each tagged with its guard. For the first sample, the solo pieces are `(1, [0,5))`, `(2, [10,20))`, `(1, [20,25))` and `(1, [26,30))`. Now **merge** a piece into the previous one when they have the same guard and the previous one ends exactly where this one starts. The first two do not merge (different guards). The second and third do not merge (different guards). The third and fourth do not merge (they have a gap of one minute). So the stretches are `5`, `10`, `5` and `4`, and the longest is 10.

This is the classic "merge touching intervals" step, applied to solo pieces with a guard label. Our sweep does it on the fly: `run_g` is the label of the last piece, and the condition "the previous piece ends exactly here" is replaced by "the previous piece was solo", because the sweep sets `run_g = -1` after any non-solo piece. Seeing the two views side by side helps. The sweep finds the pieces, and the merge rule finds the stretches. The two jobs are separate, and each has its own invariant.

### Other ways to name the lone guard

The sum is not the only way. A **hash set** of the guards in the room works: add on arrival, remove on departure, and when its size is 1, read the only member. It costs `O(1)` per event and a little more memory and code. A **counter per guard** works the same way. And **XOR** works: XOR every guard number in and out. A number XOR itself is zero, so every arrival is undone by its departure, and with one guard left the XOR is that guard's number. The XOR of numbers below `2^17` always stays below `2^17`, and guard numbers are at most `10^5 < 131072`, so it cannot overflow.

The sum trick works for any operation where each value can be "undone", like sum and XOR. It does not work for `max`, because a departure cannot undo a maximum. Knowing why a trick works tells you exactly when it stops working.

### Heavier tools that also work

Some other tools solve this problem, but they are heavier than needed. A **segment tree** over the time axis with "add to range" can hold the count of guards at each minute, and it can answer queries later. It costs `O(n log T)` with a lot of code, and it gives nothing extra here, because we only need one left-to-right pass. An **ordered multiset** of the guards currently in the room, with insert on arrival and erase on departure, also works: when its size is 1, read its only member. It costs `O(log n)` per event and needs care with equal values. And a **priority queue** keyed by end time works for "who is in the room", but a plain queue cannot remove a guard who leaves out of order, unless you add lazy deletion.

When a plain running sum is enough, use it. The best interview answer is the simplest one that you can prove.

### Recap

Let's collect the insights, so we can rebuild the solution from memory:

1. The day falls into pieces. In each piece the room is fixed.
2. For each piece, `count` tells how many guards are in the room, and `idsum` tells who, when the count is 1.
3. Apply **all** events of one time before reading the piece.
4. A solo piece of the same guard extends the stretch, a solo piece of another guard starts a new one, and a non-solo piece ends it.
5. Keep `idsum` in 64 bits. Scan guards upward with a strict `>`, starting from `−1`.

In equations: `count(t) = #starts(≤ t) − #ends(≤ t)`, `idsum(t) = Σ g over starts(≤ t) − Σ g over ends(≤ t)`, and the lone guard is `who = idsum` when `count = 1`.

## Writing The Solution

If the examples and the pseudocode are done, the code is short. Before we write it, let's go through some sanity checks:

- Are **all events at one time** applied before the piece starting there is read? Yes. No piece of length zero is ever looked at.
- Is the lone guard **`idsum`**, read only when `count == 1`? Yes.
- Is `idsum` a **64-bit** number in C, C++ and Java? Yes.
- Does a solo piece of the **same** guard extend the stretch, and a solo piece of **another** guard start a new one? Yes.
- Does a **non-solo** piece (zero guards, or two or more) reset the stretch? Yes.
- Is the best guard found by scanning numbers **upward** with a **strict** `>`, starting from `−1` and 0? Yes.
- Does the loop stop when no events are left, without reading a piece after the last event? Yes.
- Does the array of guard times have room for guard number `10^5`? Yes, it has `10^5 + 1` cells.

The per-guard times live in an array of size `10^5 + 1`, indexed by guard number. In C++ we sort a `vector<pair<int, int>>` of `(time, signed guard)`. In Java, to avoid sorting objects, each event is packed into one `long`: the time in the high bits and `g + 2^19` in the low 20 bits, so sorting the `long` array sorts by time, and unpacking gives the signed guard back. C uses `qsort` on a small struct. JavaScript sorts arrays of pairs with a compare function on the time.

Why does the Java packing work? A time is at most `10^6`, which needs 20 bits. The value `g + 2^19` is between `2^19 − 10^5` and `2^19 + 10^5`, which is positive and below `2^20`. So `time · 2^20 + (g + 2^19)` keeps the time in the high bits and the signed guard number, shifted to be positive, in the low 20 bits. Comparing two packed values compares the times first, and only for equal times the guard parts, which is all the sort needs. To unpack, `>> 20` gives the time, and `(value & (2^20 − 1)) − 2^19` gives the signed guard back. Packing two small numbers into one `long` is a common Java trick to sort pairs without creating objects.

Some notes on the languages. In C++, sorting `pair<int, int>` sorts by time first and then by the signed guard number. This puts the departures (negative numbers) before the arrivals at the same time. In JavaScript, the default `sort()` compares numbers as text, so `[10, 9, 100].sort()` gives `[10, 100, 9]`. Always give a compare function, as the reference does. In C, `qsort` needs a compare function that returns an `int`: do not return `a - b` for large values, because the subtraction can overflow. In Python, reading all the input with `sys.stdin.buffer.read().split()` is faster than reading line by line.

[[code-tabs]]

### Reading the code line by line

Let's read the reference once, as a map. The function has four parts.

1. **Make the events.** Every shift gives two events, `(l, +g)` and `(r, −g)`. We store the sign in the guard number. Guard numbers are at least 1, so `+g` and `−g` are never confused with each other.
2. **Sort them.** The sort key is the time. Nothing else matters.
3. **Walk the events in groups.** The outer loop takes the time `t` of the next event. The inner loop applies every event with that time to `count` and `idsum`. Then it asks if events are left. If not, the walk ends: after the last event the room is empty, so there is no piece to read. Otherwise `length` is the distance to the next time. Then comes the `if count == 1` block with the three updates (total, `solo[who]`, the run) and the `else` branch that resets the run.
4. **Find the best guard.** A loop over guard numbers from 1 up to `10^5` with a strict `>`.

If you can say these four parts from memory, you can rewrite the whole solution in any language in a few minutes.

The `main` part reads `n` and then the `n` shifts, calls the function once, and prints the four numbers on one line. All four numbers come from the same walk. There is no second pass over the shifts, only the scan over guard numbers at the end.

How short the code is should surprise you. The thinking was the work: what the pieces are, what the two running numbers mean, and why the events of one minute go together. Once those are clear, the loop is a few lines.

## Testing / Reflection

Let's watch the first sample once more. Here is each piece of time, solo or not, and the stretch growing and breaking:

[[visual:solo-guard-dry-run]]

Use the slider to go piece by piece. At the piece `[20, 25)`, check that `count` and `idsum` are both 1, although the events at minute 20 were `-2` and `+1`. At `[25, 26)`, check that `run_len` is back to 0.

### What is the time complexity?

Building the events is `O(n)`, sorting them is `O(n log n)`, and the walk is `O(n)`: every event is applied once and every piece is read once. The final scan over guard numbers is `O(G)` with `G = 10^5`. The time complexity is **`O(n log n + G)`**.

Let's look at the constants. There are `2n = 6 · 10^4` events. A sort needs about `2n × log2(2n)`, which is `6 · 10^4 × 16 ≈ 10^6` comparisons. The walk reads each event once, so it is `6 · 10^4` steps plus up to `6 · 10^4` pieces. The scan is `10^5` steps. In total it is about `1.2 · 10^6` simple steps. That is below the cost of reading the input. In our run on a relay day with `30000` shifts, the Python reference took about 0.1 seconds, and the C++ one took about 0.02 seconds.

```text
method                                n = 3 * 10^4 shifts
check every shift for every piece     about 1.8 * 10^9 checks
difference array over minutes         about 10^6 steps (and 12 MB)
sort events + one sweep               about 1.2 * 10^6 steps
```

The difference array and the event sweep have a similar number of steps here, because the day has `10^6` minutes and the register has `6 · 10^4` events.

### What is the space complexity?

`O(n + G)`: the events, and one counter per possible guard number. In numbers, that is `6 · 10^4` events (about half a megabyte in C++ pairs, or `8` bytes each as packed Java `long`s) and `10^5 + 1` counters of 8 bytes (800 KB). It is well below the 256 MB limit.

### How to check an answer by hand

Draw the shifts as bars. Under the time line, write for each piece the number of guards and, when it is one, the guard's number, as in our first picture. The total is the sum of the lengths of the pieces with one guard. For the best guard, add up each guard's solo pieces. For the longest stretch, join neighbouring solo pieces that have the same guard, and take the longest joined run.

Two quick checks need no drawing at all. The total can never be more than the length of the union of all shifts (time with at least one guard). And the longest stretch can never be more than the best guard's time, because a stretch belongs to one guard and is part of that guard's solo time. If your output breaks either bound, the bug is in how pieces are read, not in the final scan.

### How sure can we be?

We ran a **stress test**. We made 2000 random small days with up to 10 shifts and 2 to 5 guards on a day of 8 to 40 minutes, with many touching shifts, and compared the reference with the brute force. There were no differences. We also ran the wrong-answer programs on days like these, and every one of them failed on some of them. The program that starts the best guard at 0 failed least often, because a day with no solo time at all is rare when guards are few and shifts are long. This is why the test set also has a hand-made case for it. Few guards and short days make events collide, and colliding events are where the bugs live.

### How the tests are built

Our tests have groups, and each group is there for a reason. The **samples** are the two examples above. The **minimal** group has one shift, two guards that are always together, and one handover. The **boundary** group has the largest guard number, the whole day from 0 to `10^6`, and a guard with touching shifts across the whole day. The **edge** group has the cases we named in the examples: the guard who arrives last and leaves first, a visit in the middle, three touching shifts of one guard, handovers again and again, a guard who works together with another and then alone, and gaps with nobody in the room.

Then there are generated groups. The generator has modes. In `relay` mode every shift starts where another one ends, so exact handovers are everywhere, and sometimes two guards overlap by a minute or two. In `crowd` mode the shifts are long and many guards are present, so there is little solo time. In `sparse` mode the shifts are short and far apart, so there is a lot of solo time. In `double` mode every shift is worked by two guards at the same time, so there is no solo time at all, and the answer is `0 -1 0 0` even for `3 · 10^4` shifts. In `random` and `mix` modes the guards follow different shapes at once. The **anti** group has large relay days with few guards, where touching shifts are everywhere, and one big day where every shift is doubled. They are the worst case for the brute force and a hard case for the stretch logic.

### What if the limits were bigger?

Let's think about `n = 10^6` shifts with times up to `10^9`. The events are `2 · 10^6`. Sorting is still `O(n log n)`, about `4 · 10^7` comparisons, so it takes well under a second in C++. The packed Java trick then needs 30 bits for the time and 21 for the signed guard, which is 51 bits and still fits in a `long`. The `solo` array must become a map if guard numbers are large. Memory is `2 · 10^6` events, which is about 16 MB as packed `long`s. The difference array over minutes is gone, because `10^9` cells is too much, and the event sweep is the only choice.

What if the times are small but `n` is huge? Then a **counting sort** of the events by time is `O(n + T)` and beats the comparison sort. With `T = 10^6` we can make one bucket per minute, put the events in their buckets and walk the buckets in order. This is the same as the difference array, but with the pieces skipped when a bucket is empty. It is a good thing to mention in an interview, even if you do not code it.

### Interesting observations

- The total solo time can also be written as "time with at least one guard" minus "time with at least two guards". Both are sweeps of the lesson's kind.
- The answer does not depend on how the shifts are listed, only on the times and the guards. Shuffling the input lines never changes the output.
- The walk never needs to know which **shift** a guard is on, only which **guard**. This is why two touching shifts of one guard look exactly like one long shift to the sweep: the departure and the arrival at the same minute cancel in both `count` and `idsum`.
- The final scan over guard numbers costs `10^5` steps even for a tiny input. That is fine here. With guard numbers up to `10^9` we would use a dictionary and scan only its keys.
- The "better" idea and the "optimal" idea are the same idea at two scales: one looks at every minute, the other looks only at the minutes where the room changes. Compressing time to the interesting points is one of the most common moves in interval problems.

### Common mistakes

The three wrong ways above are the main mistakes. Here are the others:

- Breaking the stretch whenever a **shift** ends, instead of whenever the lone **guard** changes or the room stops being solo.
- Joining two solo pieces of **different** guards into one stretch because both have `count == 1`.
- Checking every shift for every piece: correct, but `O(n^2)`.
- Keeping the stretch alive across a non-solo piece because the same guard is alone again afterwards. One minute of company must break it.
- Reading `idsum` as the lone guard when `count` is 0 or 2. The number means nothing then, and a guard with that number may not even exist.
- Forgetting that the last event has no piece after it, and reading `ev[i + 1]` past the end of the array.

### Related problems

Each of these uses one idea from this problem, so solving them makes it stronger.

- **Who met whom at the shaadi** (`shaadi-guests-who-met`, L2): the same events, a start and an end for every guest, sorted by time and walked once. It shows how a running count of who is present answers questions about pairs, so it is a good first step before the lone-guard question.
- **The busiest stretch of the hill jeep** (`hill-jeep-peak-load`, L2): the peak sweep this problem builds on. There the running count is read after each event, so the order of ends and starts matters; here we read it once per time. Compare the two rules.
- **The highway closure register** (`highway-closure-register`, L3): touching stretches join into one, exactly as a guard's touching shifts join into one solo stretch here. It asks you to keep stretches correct while they split and merge.

### Three variants, solved

A good test of understanding is to change the problem and solve it with the same tools. We solved these three on the samples and ran the code to check the numbers.

**Variant 1: time with exactly two guards, and which pair.** Keep `count` and the sum of the guard numbers, and add the sum of their squares, `sq`. When `count = 2` with guards `a` and `b`, we know `a + b = idsum` and `a^2 + b^2 = sq`. Then `ab = (idsum^2 − sq) / 2`, and `a` and `b` are the two roots of `x^2 − idsum · x + ab = 0`. On the first sample, the two-guard pieces are `[5, 10)` with guards 1 and 2, and `[25, 26)` with guards 1 and 3. The total two-guard time is 6, and the pair `(1, 2)` has 5 minutes and the pair `(1, 3)` has 1. The sweep is unchanged: only the numbers we keep and the test `count == 2` are new. A simpler way, if the sizes allow, is to keep the set of guards in the room and read it when its size is 2.

**Variant 2: the longest time with at most one guard.** Now empty time counts, too. The test changes from `count == 1` to `count <= 1`, and the stretch logic does not care who the guard is: any piece with `count <= 1` extends the run, and any piece with `count >= 2` resets it. On the first sample the answer is 15, which is guard 2's `[10, 20)` joined with guard 1's `[20, 25)`. On the second sample, the answer is 22: the whole day has at most one guard at every minute, including the gap `[14, 16)`. Ask the interviewer if empty time before the first shift and after the last shift counts. Here we only count the time between the first start and the last end.

**Variant 3: how many solo stretches last at least `k` minutes, and whose are they?** The stretch logic already knows when a stretch ends: when the owner changes, when a non-solo piece comes, or when the events are over. At that moment, check `run_len >= k` and record the owner. On the first sample the stretches are `(1, 5)`, `(2, 10)`, `(1, 5)` and `(1, 4)`. With `k = 5` three of them count, and with `k = 6` only guard 2's. On the second sample the stretches are `(2, 9)`, `(7, 5)`, `(4, 2)` and `(7, 4)`. With `k = 5`, two of them count: guard 2's and guard 7's first. Remember to check the very last stretch after the loop ends.

A fourth change is a good exercise: let one guard's shifts overlap. Keep a counter `c[g]` for each guard. A guard joins the room when `c[g]` goes from 0 to 1 and leaves when it goes from 1 to 0. Only then do we change `count` and `idsum`. For the register `1 [0,10), 1 [5,15), 2 [8,12), 3 [20,25)`, the plain sweep reports 13 solo minutes (it thinks two guards are present from 5 to 8), and the counter version reports the true 16: guard 1 alone for 11 and guard 3 for 5.

### How could you find this in an interview?

You may not see the sum trick at once. Here is a path that gets you there step by step. First, solve the easy question "how many guards are in the room at each minute" with the sweep from the lesson. Second, ask what extra fact you need when the count is 1: you need the name of the guard. Third, ask what you know at that moment: every guard who arrived has either left or not, and you add and remove at the same moments as the count. So any value you add on arrival and remove on departure is a "running total of the room". Fourth, pick a value that tells you the one member when there is only one member: the guard's own number. The sum is the simplest total of that kind. Fifth, check it with a tiny example by hand, such as the second sample.

If you do not find the trick, you can still pass with a hash set of guards in the room. Say it aloud: "I will keep the set of guards on duty; when its size is one, I read the member." Then, if time allows, say "we can replace the set with a sum, because the guard's shifts never overlap". Showing that you know the trade is as good as showing the trick.

### How to remember it

A short way to keep this problem in your head is the three-part picture: **pieces, two numbers, one rule for the run.** Pieces come from the events. The two numbers are `count` and `idsum`. The rule for the run is "same guard and still solo: grow, else restart". If you can draw the first sample's time line and write the three words under it, you can rebuild the code.

Learning science has a tip for this. Recalling something from memory, without looking, helps you keep it much longer than reading it again. So close this page tomorrow, take a blank sheet, and write the solution for the second sample from the start. Then check it against the table. If you make a mistake, that is good news: the mistake shows you exactly which claim of the proof you have not yet made your own. Come back to this problem after three days, and again after a week.

### Interview follow-ups

- "Print the solo time of every guard." The array `solo` already has it. Print the non-zero entries in order of guard number.
- "Give the best guard by **longest stretch** instead of by total." Remember, together with `longest`, the guard who owns it. On a tie, decide with the interviewer whether the earliest stretch or the smallest guard number wins, and compare with `>` or `>=` as needed.
- "What if the interviewer changes the question?" The usual changes keep the same sweep. Pay for time with **exactly two** guards (Variant 1). Find the longest time with **at most one** guard, empty time included (Variant 2). Pay only for solo stretches of at least `k` minutes (Variant 3). Let the shifts of one guard overlap: keep a counter per guard, and count the guards whose counter is positive.
- "Shifts arrive live during the day, and the office wants the totals so far after each one." If shifts arrive in order of start time, the sweep can run as they come. Otherwise each new shift changes pieces in the past, and an ordered map of pieces with counts is needed.
- "Times go up to `10^18`." Only the types change: times and lengths need 64 bits, and sorting stays the same. The difference array no longer works, and the event sweep does.
- "Which minute of the day had the most guards?" This is the lesson's peak sweep on the same events. One more running maximum in the same walk answers it.
- "Can you do it with less memory?" The array `solo` is only needed for the best guard. With a hash map, only guards who were ever alone take space. If the shifts come sorted by guard, one pass per guard is possible, but the stretch needs the global order.
- "How would you test it?" Compare against the brute force on thousands of small random days with few guards, so that ties and handovers are common. Then add the hand-made cases: touching shifts, a one-minute visit, an empty day and the largest numbers.

**Reflection links a new idea to an old one. The lesson's sweep counts how many intervals are open. Asking for "exactly one" adds the question "which one?", and a second running number, the sum of the guard numbers on duty, answers it for free, as long as every event at the same moment is applied before the room is read, so that a handover never creates a moment that did not exist.**
