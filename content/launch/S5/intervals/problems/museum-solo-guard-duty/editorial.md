## Problem

**Each of `n` shifts `g l r` puts guard `g` in the room during `[l, r)`; a guard's own shifts never overlap but may touch. Solo duty is time with exactly one guard in the room. Print the total solo time, the guard with the most solo time (smallest number on a tie, `-1 0` if there is none) and that time, and the longest unbroken stretch during which the same guard is alone. Up to `3 · 10^4` shifts, times up to `10^6`, guard numbers up to `10^5`.**

```text
Input        Output
4            24 1 14 10
1 0 10
2 5 20
1 20 30
3 25 26
```

Guard 1 is alone from 0 to 5. From 5 to 10 guards 1 and 2 overlap. Guard 2 is alone from 10 to 20, a stretch of 10. At minute 20 guard 2 leaves and guard 1 comes back: guard 1 is alone from 20 to 25, then guard 3 joins for one minute, then guard 1 is alone again from 26 to 30. The total is `5 + 10 + 5 + 4 = 24`. Guard 1 has `5 + 5 + 4 = 14`, guard 2 has 10, so guard 1 is the best. The longest unbroken stretch is guard 2's 10 minutes.

## Understand The Problem

Let's not jump to code. "Exactly one" sounds like a small change from the lesson's "how many at once", but it brings two new questions: **who** is the one, and when does one guard's lonely time **continue** and when does it **break**.

> **Note:** In an interview, for any "time covered by exactly one interval" problem, ask four things first: "do you need the total, the owner, or the longest piece?", "if the same person's two intervals touch, is that one piece?", "what if nobody is ever alone?" and "can one person's intervals overlap each other?". Here: all three, yes, print `-1 0` for the best guard, and no.

Let's break the statement into its **key parts**:

- A shift is **half-open**, `[l, r)`: the guard is there at minute `l` and gone at the moment minute `r` starts.
- **Solo duty** is time with **exactly one guard** in the room. Zero guards or two or more do not count.
- A guard's own shifts **never overlap**, so the number of shifts on duty at any moment equals the number of guards on duty.
- **Three answers**: the total, the best guard with that guard's time, and the longest solo stretch.
- On a tie for the best guard, the **smallest number** wins. With no solo time at all, the best guard is **`-1`** with time **`0`**.
- A solo stretch **continues** across a minute `x` where the same guard ends one shift and starts the next; it **breaks** whenever someone else is alone instead, or nobody is there, or a second guard joins.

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

We do not know what goes inside yet. But we know the input, the output and the size.

### Questions about the input

- How many shifts? **1 to `3 · 10^4`.**
- What times? **0 to `10^6`**, with `l < r`.
- What guard numbers? **1 to `10^5`**, and not all of them are used.
- Can two shifts of the same guard overlap? **No.** They may touch.
- Can two different guards have exactly the same shift? **Yes.** Then neither is ever alone during it.
- Are the shifts sorted? **No.**

### Questions about the method

- May we look at every minute? **Correct, but slow-ish**: `10^6` minutes, and for each we must know who is there.
- May we look only at the times where something happens? **Yes.** Between two neighbouring starts or ends, the set of guards in the room does not change. We will call each such stretch a **piece**.
- For each piece, do we need the whole list of guards on duty? **No.** We only need to know whether there is exactly one, and if so, which one.

### Questions about the output

- How big can the total be? **At most `10^6`**, the whole day. It fits in an `int`.
- How big can one guard's time or the longest stretch be? Also at most `10^6`.
- Is there always a best guard? **No.** If two guards always work together, or the room is never watched by just one, there is no solo time, and the best guard is `-1`.
- Is the longest stretch ever larger than the total? **No.** It is one piece of the total. With no solo time at all, it is 0.

### Questions about the order of work

- If we walk the pieces from left to right, can we update the three answers as we go? **Yes.** The total and each guard's time just add up. The longest stretch needs one more number: the length of the current stretch, and whose it is.
- When does the current stretch end? **At the first piece that is not solo for the same guard**: a non-solo piece, or a solo piece of another guard.
- Do pieces of zero length ever appear? **Not if all events at the same minute are handled together.** That turns out to be the key to the "same guard continues" rule.

### Turning the story into numbers

Let's draw the first sample on a time line. Each row is one shift; the bottom row says how many guards are in the room, and who, when there is only one:

```text
minute     0    5    10   15   20   25   30
g1 [0,10)  [---------)
g2 [5,20)       [--------------)
g1 [20,30)                     [---------)
g3 [25,26)                          [)
on duty    1(g1) 2   1(g2)          1(g1) 2 1(g1)
```

Reading from the left: `[0, 5)` guard 1 alone, `[5, 10)` two guards, `[10, 20)` guard 2 alone, `[20, 25)` guard 1 alone, `[25, 26)` two guards, `[26, 30)` guard 1 alone. Notice minute 20: guard 2 leaves at the same moment guard 1 arrives. If we looked at the room "between" those two events, we would see either nobody or both, depending on which event we handle first. But no real moment has nobody or both; at every moment from 20 on, guard 1 is alone. That is exactly why all events at one minute must be applied together before we look.

Look also at minute 25 to 26. Guard 3 visits for a single minute. In that minute two guards are in the room, so it is not solo, and it cuts guard 1's afternoon into two stretches, `[20, 25)` and `[26, 30)`. Guard 1's total still gets both, 5 and 4, but the longest stretch cannot use them together. Short visits like this are what make "total solo time of a guard" and "longest stretch" different numbers, and our tests contain many of them.

## Coming Up With The Solution

Let's look at a few small examples first. Each one is chosen to break a wrong idea.

```text
shifts 2 [0,5), 2 [5,9), 7 [9,14), 4 [16,18), 7 [18,22)   ->  20 2 9 9
```

**Why this example?** It is the second sample. Guard 2 works two touching shifts, so guard 2 is alone without a break from 0 to 9: one stretch of 9. At minute 9 guard 2 hands over to guard 7: a new stretch starts. Guards 2 and 7 both end with 9 solo minutes, and the smaller number, 2, is printed. A solution that breaks the stretch at minute 5 prints a longest stretch of 5; one that keeps the larger number on a tie prints guard 7.

```text
shifts 1 [0,10), 2 [5,20), 3 [8,12)   ->  13 2 8 8
```

**Why this example?** At minute 10 guard 1 leaves, but guard 3 arrived after guard 2. From 12 to 20 guard 2 is alone. A solution that remembers "the guard who arrived last" thinks guard 3 is the lone one after minute 12, even though guard 3 has left too. The lone guard has to be found from who is still there, not from the order of arrivals.

```text
shifts 3 [0,5), 4 [0,5)   ->  0 -1 0 0
```

**Why this example?** Two guards always together. There is no solo time at all. The best guard must be printed as `-1`, not as guard 0 or guard 3.

```text
shifts 5 [0,4), 6 [4,10)   ->  10 6 6 6
```

**Why this example?** Two different guards hand over exactly. Each is alone the whole time, but the stretch breaks at minute 4: the longest stretch is guard 6's 6 minutes, not 10.

```text
shifts 8 [0,100), 9 [40,60)   ->  80 8 80 40
```

**Why this example?** Guard 8 is alone twice, `[0, 40)` and `[60, 100)`, with guard 9 in between. Guard 8's total is 80, but the longest unbroken stretch is only 40. The total of a guard and the longest stretch are different questions.

Let's write down what we notice:

- Between two neighbouring event times, the guards in the room do not change. The day falls into **pieces**.
- In each piece, we need two numbers: **how many** guards are in the room, and, if it is one, **which**.
- The "how many" is the lesson's sweep: `+1` at every start, `−1` at every end, a running sum.
- The "which" can be found with a second running number: the **sum of the numbers** of the guards in the room. Add `g` when guard `g` arrives, subtract `g` when guard `g` leaves. When exactly one guard is in the room, this sum is that guard's number.

The last point is a small trick worth understanding well. We do not keep a list of who is in the room. We keep only two numbers, `count` and `idsum`. When `count = 1`, the set of guards in the room has one member, and the sum of a one-member set is that member. When `count` is 2 or more, `idsum` is some meaningless number, but we never use it then. It works because the guard's own shifts never overlap: the same guard is never counted twice at once. (If they could overlap, `count` would count shifts, not guards, and both numbers would need more care.)

The three answers then come from one walk over the pieces:

- **total**: add the length of every piece with `count = 1`;
- **per guard**: add that length to `solo[idsum]`;
- **longest**: keep `run_g` (the guard of the current stretch) and `run_len`. A solo piece of the same guard extends the stretch; a solo piece of another guard starts a new one; a non-solo piece ends it.

Let's make sure the sum really names the right guard, with a short argument. After the events up to some time `t` are applied, `count` is the number of arrivals minus the number of departures so far, and `idsum` is the sum of the numbers of arrivals minus the sum of the numbers of departures so far. Every guard who has left was counted once in and once out, so those guards cancel in both numbers. What remains is exactly the guards who are in the room after `t`: `count` is how many, and `idsum` is the sum of their numbers. When that count is 1, the sum of one number is the number.

And the stretch rule? Two neighbouring pieces share an end point, so they are back to back in time with no gap. If both are solo with the same guard, that guard was alone through the end of the first piece and the start of the second, so the stretch did not break. If the second piece is solo with another guard, the first guard is not alone in it, so the first guard's stretch ended. If the second piece is not solo, nobody's stretch continues through it. Those are the three cases the code handles, and there are no others.

### Brute force

The first correct idea cuts the day at every start and end and, for each piece, asks every shift whether it covers the piece:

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

This is correct, and our `brute.py` does exactly this. It treats the joining rule correctly for free: pieces never have zero length, because `xs` has no repeated times, so a guard's touching shifts give two neighbouring pieces with the same lone guard, and the stretch continues.

But each piece looks at every shift. There are up to `2n − 1 ≈ 6 · 10^4` pieces and `3 · 10^4` shifts: about `1.8 · 10^9` checks. That is far too slow in Python and slow in any language.

What is wasted? From one piece to the next, only the shifts that start or end at the boundary change. All the other shifts give the same answer to "do you cover this piece?" as before. The brute force asks them again anyway.

Could we instead walk minute by minute, with a difference array over time? With times up to `10^6`, an array of `10^6 + 1` counts is fine for **how many** guards are in the room at each minute. But it does not say **who**. We could keep a second difference array of guard numbers, the same sum trick laid out over time, and then read each minute. That is `O(n + T)` with `T = 10^6`, and it works. But it walks a million minutes even when there are only three shifts, and it does not scale if times grow to `10^9`. The event sweep does the same thing while visiting only the times where something happens.

### Optimal

Turn every shift into two **events**: `(l, +g)` and `(r, −g)`. Sort the events by time. Walk them, keeping `count` and `idsum`, and handle **all events with the same time together** before looking at the piece that starts there:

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

Why must all events at the same time be applied first? Because only then is every `length` positive, and every piece we look at is a real stretch of time. Think of minute 5 in the second sample: guard 2 leaves (end of `[0, 5)`) and guard 2 arrives (start of `[5, 9)`). Handled together, `count` stays 1 and `idsum` stays 2, and the piece `[5, 9)` extends guard 2's stretch to 9. Handled one at a time, the code would look at the room after the first event, see `count = 0` for a piece of length 0, and break the stretch. The answer for the longest stretch would be 5 instead of 9, although no real moment had an empty room. A piece of length zero is not a piece of time; letting it break a stretch is a bug.

This also means the order of events **within** one time does not matter: arrivals and departures at minute `t` are all applied before the piece `[t, next)` is read. The lesson's end-before-start rule was needed for **peaks**, because there the code read the running sum after each event. Here we read it once per time, so we do not need any rule inside a time at all.

Why is the best guard chosen "smallest number among the largest"? We scan guard numbers from 1 upward and update only when `solo[g]` is **strictly** larger than the best so far. The first guard to reach the largest value keeps it, and that is the smallest number. Starting the best at `−1` with time 0, and updating only on a positive time, leaves `−1 0` when there is no solo time at all.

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

At time 20 both events are applied before the piece is read: `count` goes `1 → 0 → 1`, but we only look at the final 1, and `idsum` goes `2 → 0 → 1`, so the lone guard is 1. The stretch changes owner from guard 2 to guard 1, so it starts again at length 5. At time 26 guard 3 leaves and guard 1 is alone again, but the stretch is new: the two-guard minute `[25, 26)` broke it.

The per-guard times are `solo[1] = 5 + 5 + 4 = 14` and `solo[2] = 10`. The best guard is 1 with 14. Output `24 1 14 10`, as expected.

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

At time 5, guard 2's two shifts touch: the stretch continues and grows to 9. At time 9 the room keeps one guard, but the guard changes from 2 to 7, so a new stretch starts. The totals are `solo[2] = 9`, `solo[4] = 2`, `solo[7] = 5 + 4 = 9`. Guards 2 and 7 tie at 9, and guard 2 wins. The total is `9 + 5 + 2 + 4 = 20`. Output `20 2 9 9`.

One more run, on the example with guard 8 and guard 9, because it separates the two "longest" ideas:

```text
time  apply   count  idsum  piece        length  solo?  who  run (who, len)  longest  solo[8]
0     +8      1      8      [0, 40)      40      yes    8    (8, 40)         40       40
40    +9      2      17     [40, 60)     20      no     -    (-, 0)          40       40
60    -9      1      8      [60, 100)    40      yes    8    (8, 40)         40       80
100   -8      0      0      (no more events)
```

Guard 8 collects 80 solo minutes, but in two stretches of 40, because guard 9's visit in the middle resets the run. Output `80 8 80 40`. A solution that keeps the run going across a non-solo piece, "because the same guard comes back", prints 80 as the longest stretch, which is wrong: for twenty minutes guard 8 was not alone.

A **wrong turn** worth seeing: instead of the sum trick, it feels natural to remember "the guard who came in last" and to call that guard the lone one when `count` drops to 1. That is right when guards leave in the reverse order of arrival, like plates on a stack, and wrong otherwise. In the second "Why this example?", guard 3 arrives last and also leaves first, so at minute 12 the lone guard is guard 2, an older arrival. The lesson: a single number that only remembers the latest event cannot know who is left after a departure; a number that every arrival **and** every departure changes, like a sum, can.

Here is that wrong turn traced on the example `1 [0,10)`, `2 [5,20)`, `3 [8,12)`:

```text
time  apply   count  last arrived  idsum  piece      right lone guard  wrong lone guard
0     +1      1      1             1      [0, 5)     1                 1
5     +2      2      2             3      [5, 8)     -                 -
8     +3      3      3             6      [8, 10)    -                 -
10    -1      2      3             5      [10, 12)   -                 -
12    -3      1      3             2      [12, 20)   2                 3  (wrong)
20    -2      0      3             0
```

At time 12, `count` is 1 and `idsum` is 2: guard 2 is alone. "Last arrived" still says 3, a guard who has just gone home. The wrong code gives guard 3 eight solo minutes for time it was not even in the building.

A second wrong turn is in the sum itself. With `3 · 10^4` guards in the room, each with a number up to `10^5`, `idsum` can reach `3 · 10^9`, past `2^31`. In C++ and C, a signed `int` that passes `2^31 − 1` is undefined behaviour: on most machines it wraps around and, curiously, comes back to the right value when the room empties down to one guard, but the language does not promise that, and an optimizing compiler may assume it never happens. Keep `idsum` in 64 bits. In Java an `int` wraps by definition, but a `long` is clearer, so we use `long` there too.

A third wrong turn is about what "breaks" a stretch. It is tempting to end a stretch whenever a **shift** ends, because that is where the event is. But a shift ending is not the same as the guard leaving: the same guard may start the next shift at that very minute. The stretch must end only when the **lone guard changes** or the room **stops being solo**. Grouping the events by time and comparing `who` with `run_g` is what puts the break in exactly the right places, and nowhere else.

There is another way to find the lone guard: keep the **set** of guards in the room (a hash set, or a counter per guard), and when its size is 1, read its only member. That costs `O(1)` per event with a hash set, so it is just as fast; it simply needs more memory and more code. A third way is XOR instead of sum: XOR every guard number in and out; with one guard left, the XOR is that guard. Both work for the same reason as the sum: every arrival is undone by a departure, and what remains describes exactly who is still there.

## Writing The Solution

If the examples and the pseudocode are done, the code is short. Some sanity checks before we write:

- Are **all events at one time** applied before the piece starting there is read? Yes. No piece of length zero is ever looked at.
- Is the lone guard **`idsum`**, read only when `count == 1`? Yes.
- Is `idsum` a **64-bit** number in C++, C and Java? Yes.
- Does a solo piece of the **same** guard extend the stretch, and a solo piece of **another** guard start a new one? Yes.
- Does a **non-solo** piece (zero guards or two or more) reset the stretch? Yes.
- Is the best guard found by scanning numbers **upward** with a **strict** `>`, starting from `−1` and 0? Yes.
- Does the loop stop when no events are left, without reading a piece after the last event? Yes.

The per-guard times live in an array of size `10^5 + 1`, indexed by guard number. In C++ we sort a `vector<pair<int, int>>` of `(time, signed guard)`. In Java, to avoid sorting objects, each event is packed into one `long`: the time in the high bits and `g + 2^19` in the low 20 bits, so sorting the `long` array sorts by time, and unpacking gives the signed guard back. C uses `qsort` on a small struct, and JavaScript sorts arrays of pairs with a compare function on the time.

Why does the Java packing work? A time is at most `10^6`, which needs 20 bits, and `g + 2^19` is between `2^19 − 10^5` and `2^19 + 10^5`, which is positive and below `2^20`. So `time · 2^20 + (g + 2^19)` keeps the time in the high bits and the signed guard number, shifted to be positive, in the low 20 bits. Comparing two packed values compares the times first, and only for equal times the guard parts, which is all the sort needs. To unpack, `>> 20` gives the time, and `(value & (2^20 − 1)) − 2^19` gives the signed guard back. Packing two small numbers into one `long` is a common Java trick to sort pairs quickly without creating objects.

[[code-tabs]]

> **Note:** The order of events with the same time does not matter in our code, because they are all applied before we look. If your sweep reads the running state after **each** event, then the order does matter, and you are back to the lesson's tie rules. Grouping by time is the simplest way to make ties a non-question.

The `main` part reads `n` and then the `n` shifts, calls the function once, and prints the four numbers on one line. All four numbers come from the same walk; there is no second pass over the shifts, only the scan over guard numbers at the end.

## Testing / Reflection

Let's watch the first sample: each piece of time, solo or not, and the stretch growing and breaking.

[[visual:solo-guard-dry-run]]

### What is the time complexity?

Building the events is `O(n)`, sorting them `O(n log n)`, and the walk `O(n)`: every event is applied once and every piece is read once. The final scan over guard numbers is `O(G)` with `G = 10^5`. The time complexity is **`O(n log n + G)`**.

```text
method                                n = 3 * 10^4 shifts
check every shift for every piece     about 1.8 * 10^9 checks
sort events + one sweep               about 10^6 steps
```

### What is the space complexity?

`O(n + G)`: the events, and one counter per possible guard number.

### How to check an answer by hand

Draw the shifts as bars and, under the time line, write for each piece the number of guards and, when it is one, the guard's number, as in the first picture. The total is the sum of the lengths of the pieces with one guard. For the best guard, add up each guard's solo pieces. For the longest stretch, join neighbouring solo pieces that have the same guard, and take the longest joined run. Two quick checks need no drawing at all. The total can never be more than the length of the union of all shifts (time with at least one guard). And the longest stretch can never be more than the best guard's time, because a stretch belongs to one guard and is part of that guard's solo time. If your output breaks either bound, the bug is in how pieces are read, not in the final scan.

### Interesting observations

- The sum trick works for any group operation where every value can be "undone": sum with subtraction, XOR with XOR. It does not work with `max`, because a departure cannot undo a maximum. Knowing why a trick works tells you exactly when it stops working.
- If one guard's shifts could overlap, `count` would count shifts, and a single guard with two overlapping shifts would look like two guards. The fix would be a counter per guard and a count of guards with a positive counter. The promise in the statement keeps the simple version correct.
- The total solo time can also be written as "time with at least one guard" minus "time with at least two guards". Both are sweeps; the lesson's peak-style sweep gives each in one pass.
- A guard can be the best guard without having the longest stretch, as in the example with guard 8, whose 80 minutes come in two stretches of 40.
- The longest stretch can never cross a moment when a second guard is present, not even for one minute: one minute of company breaks it, as guard 3 does in the first sample.
- The answer does not depend on how the shifts are listed, only on the times and the guards. Shuffling the input lines never changes the output.
- The walk never needs to know which **shift** a guard is on, only which **guard**. That is why two touching shifts of one guard look exactly like one long shift to the sweep: the departure and the arrival at the same minute cancel in both `count` and `idsum`.
- Empty pieces (nobody in the room) and crowded pieces (two or more) are treated the same way: neither is solo, both break a stretch. The problem never asks to tell them apart, so the code does not.
- The final scan over guard numbers costs `10^5` steps even for a tiny input. That is fine here; with guard numbers up to `10^9` we would use a dictionary instead of an array and scan only its keys.

### Common mistakes

- Reading the room after **each** event, so a handover at the same minute creates a zero-length piece that breaks the stretch.
- Taking the guard who arrived last as the lone guard. It works only when guards leave in the reverse order of arrival, which real duty rosters almost never do.
- Keeping `idsum` in a 32-bit signed `int`.
- Choosing the best guard with `>=`, so a tie goes to the larger number. The second sample, where guards 2 and 7 tie at 9 minutes, catches it at once.
- Starting the best guard at 0, so a day with no solo time prints guard 0 instead of `-1`, a guard number that does not exist in the register.
- Breaking the stretch whenever a **shift** ends, instead of whenever the lone **guard** changes or the room stops being solo.
- Joining two solo pieces of **different** guards into one stretch because both have `count == 1`.
- Checking every shift for every piece: correct, but `O(n^2)`.
- Keeping the stretch alive across a non-solo piece because the same guard is alone again afterwards: one minute of company must break it.
- Reading `idsum` as the lone guard when `count` is 0 or 2: the number is meaningless then, and a guard with that number may not even exist.

How sure can we be? A **stress test**: thousands of random days with up to 10 shifts and 2 to 5 guards on a day of 12 to 60 minutes, with many exact handovers, comparing with the brute force that checks every shift for every piece. The zero-length-piece bug and the last-arrival bug fail within the first few dozen days; the tie bug needs days where two guards end with the same time, which a small number of guards makes common.

### Edge cases our tests check

One shift; two guards always together, so nobody is ever alone; exact handovers between different guards; a guard whose own shifts touch, so the stretch continues; a guard who leaves while an older guard stays; a tie for the best guard; a short visit that cuts a long solo stretch in two; gaps when nobody is there; times at 0 and `10^6`; guard numbers up to `10^5`; `3 · 10^4` shifts in a long relay, where checking every shift for every piece is too slow.

### Interview follow-ups

- "Print the solo time of every guard." The array `solo` already has it; print the non-zero entries in order of guard number.
- "Give the best guard by **longest stretch** instead of by total." Remember, together with `longest`, the guard who owns it; on a tie, decide with the interviewer whether the earliest stretch or the smallest guard number wins, and compare with `>` or `>=` accordingly.
- "Pay for time with **exactly two** guards to each of them." Keep both the sum and the sum of squares of the guard numbers; with two guards `a` and `b`, `a + b` and `a^2 + b^2` give `a` and `b`. Or keep a set of who is on duty. The sweep stays the same.
- "Shifts of the same guard may overlap." Keep a counter per guard; a guard joins the room when the counter goes from 0 to 1 and leaves when it goes back to 0. Feed only those changes into `count` and `idsum`.
- "Find the longest time with **at most one** guard, including empty time." Change the solo test to `count <= 1`, and decide with the interviewer whether an empty stretch and a solo stretch can join.
- "Shifts arrive live during the day, and the office wants the totals so far after each one." If shifts arrive in order of start time, the sweep can run as they come; otherwise each new shift changes pieces in the past, and an ordered map of pieces with counts is needed.
- "Times go up to `10^18`." Only the types change: times and lengths need 64 bits, and sorting stays the same.
- "The allowance is paid per solo stretch, but only for stretches of at least `k` minutes." When a stretch ends (or the walk ends), check its length and pay its owner if it is long enough. The stretch logic already knows when each stretch ends.
- "Which minute of the day had the most guards?" That is the lesson's peak sweep on the same events; one more running maximum in the same walk answers it.

**Reflection links a new idea to an old one: the lesson's sweep counts how many intervals are open; asking for "exactly one" adds the question "which one?", and a second running number, the sum of the guard numbers on duty, answers it for free, as long as every event at the same moment is applied before the room is read, so that a handover never creates a moment that did not exist.**
