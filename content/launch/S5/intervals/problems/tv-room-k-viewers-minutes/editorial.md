## Problem

**Each student watches during `[l, r)`. For every evening print the peak (the most students in the room at one minute) and the number of minutes with at least `k` students in the room.**

```text
Input        Output
2            3 30
3 2          1 20
0 30
10 40
20 50
2 1
0 10
10 20
```

On the first evening all three students are in the room during `[20, 30)`, so the peak is 3. At least 2 students are there during `[10, 40)`: 30 minutes. On the second evening one student leaves at minute 10 just as the other arrives, so they are never together: the peak is 1, and with `k = 1` every one of the 20 minutes counts.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For any "how many at the same time" question, ask: "if one person leaves at minute 10 and another arrives at minute 10, are they together?" Here the answer is no. It decides the order of events at the same minute, and the second sample is built on it.

Let's break the statement into its **key parts**:

- Each student is a half-open stay **`[l, r)`**: in at minute `l`, gone at minute `r`.
- The **peak** is the largest number of students present at one minute.
- A minute is **crowded** if **at least `k`** students are present: exactly `k` counts.
- We print **two numbers** per evening: the peak first, then the crowded minutes.
- If nothing is ever crowded, the second number is **0**.

Before any logic, let's write the shape of the function we will fill in:

```python
def crowd_report(views, k):
    # views: a list of (l, r); the student is in the room during [l, r)
    # return: (peak, minutes with at least k students)
    ...
```

We don't know the inside yet. But we know it takes one evening and returns two numbers.

### Questions about the input

- Can an evening have one student? **Yes**, `n ≥ 1`.
- Is `k` at most `n`? **Not always.** `k` can be bigger than `n`; then no minute can be crowded and the answer's second number is 0.
- Is `l < r` always? **Yes.**
- Are the students sorted? **No.**
- Can two students have the same stay? **Yes.**
- How big are the minutes? **From 0 up to `10^6`.**
- How many students? **Up to `5 · 10^4` in all evenings together.**

### Questions about the events

- When does the number of students change? **Only** at an `l` (it goes up by 1) or at an `r` (it goes down by 1).
- Can several events happen at the same minute? **Yes**: arrivals, leaves, or both.
- Is a student who leaves at minute 10 in the room during minute 10? **No**: the stay is `[l, r)`.
- Is a student who arrives at minute 10 in the room during minute 10? **Yes.**

### Questions about the output

- Can the peak be 1? **Yes**, if no two stays overlap.
- Can the peak be `n`? **Yes**, if all stays share a minute.
- Can the crowded minutes be 0? **Yes**, when the peak is less than `k`.
- How big can the crowded minutes be? **At most `10^6`**: they are minutes inside `[0, 10^6)`. An `int` is enough, though `long long` is a safe habit for sums of lengths.

> **Note:** The peak and the crowded minutes are linked: the crowded minutes are positive exactly when the peak is at least `k`. That gives a free sanity check on your output: `peak < k` must come with `0`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
1 student: 3 8, k = 1          ->  1 5
```

**Why this example?** The smallest case. One student, present for 5 minutes, and `k = 1` means every one of those minutes counts.

```text
2 students: 0 10 | 10 20, k = 1 ->  1 20
```

**Why this example?** The two stays touch at minute 10. They are never together, so the peak is 1, not 2. This is where the order of events at the same minute matters.

```text
4 students: 1 5 | 1 5 | 1 5 | 3 4, k = 2   ->  4 4
```

**Why this example?** Three equal stays and one inside them. During `[3, 4)` all four are present: the peak is 4. At least 2 students are present during all of `[1, 5)`: 4 minutes. Equal stays must each count.

One more angle on `k`. For `k = 1` the crowded minutes are just the minutes when **anyone** is watching: the union of the stays, as in `mess-stove-total-minutes`. For `k = n` they are the minutes when **everyone** is watching: the intersection of all stays, `max(l)` to `min(r)` if that is not empty. Our problem sits between these two, and the sweep handles every `k` with the same code. That is a good sign that the sweep is the right level of thinking for this problem.

We will use the first sample for the hand run. Its first evening has a real overlap of three students and minutes with exactly `k = 2` students, and its second evening has the touching trap.

Some observations:

- The number of students in the room changes only at some `l` (someone arrives) or some `r` (someone leaves).
- Between two such moments the count stays the same.
- So the whole evening is a list of **events**: `+1` at every `l`, `-1` at every `r`. Walking the events in time order tells us the count at every moment.

### Brute force

Let's start from index 0 and think the plain way. Cut the time line at every `l` and `r`. In each piece between two neighbouring cut points, count the students whose stay covers the piece, by checking all of them.

For the first evening the cut points are `0, 10, 20, 30, 40, 50`:

```text
piece      students present            count   >= 2?   minutes
[0, 10)    0 30                         1       no      -
[10, 20)   0 30, 10 40                  2       yes     10
[20, 30)   0 30, 10 40, 20 50           3       yes     10
[30, 40)   10 40, 20 50                 2       yes     10
[40, 50)   20 50                        1       no      -
```

The peak is 3 and the crowded minutes are `10 + 10 + 10 = 30`. Correct.

```python
cuts = sorted(set(all l and all r))
for a, b in neighbouring pairs of cuts:
    c = number of (l, r) with l <= a and b <= r
    peak = max(peak, c)
    if c >= k: crowded += b - a
```

The second evening shows the touching rule in the brute force too. Its cut points are `0, 10, 20`. The piece `[0, 10)` is covered by `0 10` only, and the piece `[10, 20)` by `10 20` only, because the test `l <= a and b <= r` for `0 10` and the piece `[10, 20)` is `0 <= 10 and 20 <= 10`, which is false. So every piece has 1 student: peak 1, and 20 crowded minutes with `k = 1`. The brute force gets the tie right for free, because it never looks at single moments, only at pieces.

It is correct, and it is our checker for small tests. But there can be `2n = 10^5` cut points, and each piece checks all `5 · 10^4` students: about `5 · 10^9` checks. Far too slow, in every language. Our anti tests have one evening with `5 · 10^4` students to stop it.

What are the faster boxes we could aim for?

- `O(n log n)`: **sort** the events, then one **sweep**.
- `O(n + range)`: a **difference array** over the minutes, since minutes are at most `10^6`.
- `O(n)`: not possible without the minutes being sorted already.

### Optimal

Turn each student into two events: `(l, +1)` and `(r, -1)`. Sort all `2n` events by time. Then sweep from left to right with three numbers:

- `active`: how many students are in the room right now;
- `prev`: the time of the previous event;
- `crowded` and `peak`: the answers so far.

For each event `(x, d)`:

1. Between `prev` and `x` the count was `active` the whole time. If `active >= k`, add `x - prev` to `crowded`.
2. Set `prev = x` and apply the event: `active += d`.
3. If `active > peak`, update `peak`.

The **order at the same minute** is the only delicate part. If one student leaves at 10 and another arrives at 10, we must apply the leave first, or `active` would briefly count both and the peak would be too big. With events stored as `(x, d)` where `d` is `-1` or `+1`, a normal sort puts `(10, -1)` before `(10, +1)`, exactly what we need.

Does the order at the same minute change the crowded minutes? No. Between two events at the same `x`, the length `x - prev` is 0, so nothing is added, whatever `active` is. Only the peak needs the right order.

Let's run it by hand from index 0. The first evening, `k = 2`. Events sorted: `(0,+1) (10,+1) (20,+1) (30,-1) (40,-1) (50,-1)`.

```text
event     active before   active >= 2?   crowded        active after   peak
(0,+1)    0               no             0              1              1
(10,+1)   1               no             0              2              2
(20,+1)   2               yes            0 + 10 = 10    3              3
(30,-1)   3               yes            10 + 10 = 20   2              3
(40,-1)   2               yes            20 + 10 = 30   1              3
(50,-1)   1               no             30             0              3
```

Peak 3, crowded 30. Now the second evening, `k = 1`: events `(0,+1) (10,-1) (10,+1) (20,-1)`.

```text
event     active before   active >= 1?   crowded        active after   peak
(0,+1)    0               no             0              1              1
(10,-1)   1               yes            0 + 10 = 10    0              1
(10,+1)   0               no             10 + 0 = 10    1              1
(20,-1)   1               yes            10 + 10 = 20   0              1
```

Peak 1, crowded 20. Look at the two rows at minute 10: the leave comes first, `active` drops to 0, and then the arrival brings it back to 1. It never reaches 2.

```python
def crowd_report(views, k):
    events = []
    for l, r in views:
        events.append((l, 1))
        events.append((r, -1))
    events.sort()
    active = peak = crowded = prev = 0
    for x, d in events:
        if active >= k:
            crowded += x - prev
        prev = x
        active += d
        peak = max(peak, active)
    return peak, crowded
```

> **Note:** In Python, `(10, -1) < (10, 1)` because tuples compare item by item, so the plain sort gives "leave first". In C++ the same holds for `pair<int, int>`. In Java and JavaScript, a neat trick is to pack an event into one number: `2x` for a leave and `2x + 1` for an arrival. Sorting the numbers then sorts by time, and leaves first at the same time. Our Java and JavaScript references do exactly this.

Why is the sweep correct? Say it as an invariant. Just before we handle the event at `x`, the variable `active` is the number of students present during the piece `[prev, x)`, because we have applied exactly the events at times up to `prev`, and nothing changes between events. So adding `x - prev` when `active >= k` adds exactly the crowded minutes of that piece, and the pieces between consecutive events cover the whole evening without overlap. For the peak: right after all events at one minute `x` are applied, `active` is the number present during minute `x`. With leaves first, `active` only goes **down** and then **up** within the same minute, so its largest value at that minute is the value after all events, the true count. The peak we record is never too big.

### Another fast way: a difference array

Because the minutes are at most `10^6`, there is a second fast method from the prefix-sum chapter. Make an array `diff` of size `10^6 + 1`. For each student, do `diff[l] += 1` and `diff[r] -= 1`. Then a running sum over the array gives the number of students present in each minute `x`: `count[x] = diff[0] + ... + diff[x]`. The peak is the largest `count[x]`, and the crowded minutes are the number of `x` with `count[x] >= k`.

The touching rule is automatic here: a student who leaves at 10 subtracts at index 10, so minute 10 already does not count them.

Let's run it on the first evening. The writes are `diff[0] += 1`, `diff[30] -= 1`, `diff[10] += 1`, `diff[40] -= 1`, `diff[20] += 1`, `diff[50] -= 1`. The running sum is 1 for minutes 0 to 9, 2 for 10 to 19, 3 for 20 to 29, 2 for 30 to 39, 1 for 40 to 49 and 0 after. The largest value is 3, and the minutes with a value of at least 2 are 10 to 39: 30 minutes. Same answer.

This is `O(n + R)`, where `R = 10^6` is the range. It is fast for our limits. The sweep is better when the range is huge (like `10^9`) and `n` is small, because it only looks at the `2n` event times. Both are worth knowing; the sweep is the one that always works.

How to choose between the two? Look at the range and at `n`. If the range is small (say up to a few million) and you like simple loops, the difference array is short and hard to get wrong. If the range is huge, or if the stays come with times like `10^9` or `10^18`, only the sweep fits in memory. In an interview, mention both and say which one you pick and why: that sentence alone shows you know the trade-off.

Now let's look at some wrong turns, because each one is a mistake learners really make.

**Wrong turn 1: arrivals before leaves at the same minute.** If the code sorts so that `+1` comes first (for example by storing arrivals as `-1` to "process them first"), the second evening goes `0 → 1 → 2 → 1 → 0`, and the peak becomes 2. The crowded minutes are still 20, so half the answer looks right. **Lesson: with half-open stays, at the same minute the leave comes first.**

**Wrong turn 2: `active > k` instead of `active >= k`.** "At least `k`" includes exactly `k`. On the first evening with `k = 2` this counts only `[20, 30)`, 10 minutes instead of 30. **Lesson: translate "at least" to `>=` and "more than" to `>`, word by word.**

**Wrong turn 3: add the minutes after applying the event.** If the code does `active += d` first and then `if active >= k: crowded += x - prev`, it uses the count of the **next** piece for the **previous** piece. On the first evening it counts `[0, 10)`, where only 1 student was present, and it misses `[30, 40)`, where 2 were. By luck the total is still 30. On the stays `0 10 | 0 5` with `k = 2` it prints 0 instead of 5. **Lesson: the piece between `prev` and `x` belongs to the count before the event at `x`.**

**Wrong turn 4: the brute force over pieces.** It is correct, but at `5 · 10^4` students it does about `5 · 10^9` checks. **Lesson: if you count "how many intervals cover this point" again and again, you are recomputing what a sweep keeps in one variable.**

**Wrong turn 5: count overlapping pairs.** Some learners try "for each pair of students, add their common minutes". That counts minutes with 3 students three times (once per pair), and it is `O(n^2)` anyway. **Lesson: questions about "how many at once" need the count at each moment, not pairs.**

**Wrong turn 6: a heap of end times, as for minimum rooms.** The heap method from the lesson finds the peak correctly: sort by start, pop ends that are `<=` the new start, push the new end, and the heap size is the count. But the crowded minutes need the length of time at each count, which the heap does not give directly. You can make it work, but the sweep answers both questions in one pass. **Lesson: choose the tool that gives every number you need.**

Here is the heap on the first evening, because it shows what it can and cannot do. Sort by start: `0 30 | 10 40 | 20 50`. Push 30: heap `{30}`, size 1. Next start 10: nothing ends by 10; push 40: `{30, 40}`, size 2. Next start 20: nothing ends by 20; push 50: `{30, 40, 50}`, size 3. The largest size, 3, is the peak. But to know how long the room held at least 2 students, we would also need to know when the size dropped from 2 to 1, which happens at minute 40, after the last start. The heap only looks at the moments when someone arrives, so the stretches after the last arrival are invisible to it.

**Wrong turn 7: sort only the start times and only the end times, separately, and walk them with two pointers.** This is a common trick for the peak (it is the minimum rooms method without a heap), and it is fine if the tie is handled with `end <= start` meaning "leave first". For the crowded minutes it also works, but the code gets two pointers, two arrays and a merge step, which is three places for an off-by-one. **Lesson: one list of `(time, change)` pairs is the simplest form of the sweep; use the two-array trick only when you need to save memory.**

> **Note:** Every sweep has the same three questions. What are the events? In what order do events at the same time go? What do I add **between** events, and what do I update **at** an event? Write the three answers before the code, and most sweep bugs never happen.

Let's recap what we found:

1. The count changes only at events: `+1` at `l`, `-1` at `r`.
2. Sort events by time, leaves first at the same time; between events the count is constant.
3. Before applying an event at `x`, add `x - prev` if `active >= k`; after applying it, update the peak. `O(n log n)`. A difference array gives `O(n + R)`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we make two events per student, `+1` at `l` and `-1` at `r`? **Yes.**
- Do leaves sort before arrivals at the same minute? **Yes.**
- Do we add `x - prev` **before** applying the event? **Yes.**
- Is the test `active >= k`? **Yes.**
- Does `prev` start at a safe value? **Yes**: `active` is 0 before the first event, so the first `x - prev` is never added.
- Do we print the peak first, then the crowded minutes? **Yes.**

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample. The frames show the moments that matter: when a stretch with at least `k` students is added to the crowded minutes, and when the peak grows.

[[visual:tv-room-dry-run]]

### What is the time complexity?

Sorting `2n` events is `O(n log n)` and the sweep is `O(n)`. So the time complexity is `O(n log n)` per evening, `O(N log N)` over the input with `N ≤ 5 · 10^4` students. The difference array is `O(n + R)` with `R = 10^6`. The brute force is about `O(n^2)`.

In numbers: `10^5` events sort in a few milliseconds in C++ and well under a second in Python, while the brute force would need minutes even in C++. That gap, not the exact constant, is what the time complexity is telling us.

### What is the space complexity?

`O(n)` for the events. The difference array needs `O(R)`.

### Interesting observations

- The sweep turns `n` stays into `2n` points and a running counter. Every "how many at once" question in this chapter is this idea in some form: minimum rooms, peak load, crowded minutes.
- The tie rule at the same minute affects the peak but not the minutes. Two outputs, two different traps: a good reason why the problem asks for both.
- The sweep never looks at the minutes between events. That is why it works the same for times up to `10^6` or up to `10^18`.
- The difference array and the sweep are the same idea: the difference array stores the events at their index, and the prefix sum is the sweep.
- For `k = 1` the answer is the union length and for `k = n` it is the length of the common part. Checking these two extremes by hand is a quick way to test a sweep.

### Common mistakes

- Arrivals before leaves at the same minute: the peak is too big.
- `active > k`: minutes with exactly `k` students are lost.
- Adding `x - prev` after applying the event instead of before.
- Forgetting that equal stays each add `+1`.
- The `O(n^2)` count per piece.
- Using `int` events in Java with the packing trick `2x + 1`: fine for `x ≤ 10^6`, but for larger times the packed number needs a `long`.

### Edge cases our tests check

One student; stays that touch (the peak must not count them together); many copies of the same stay; groups where exactly `k` students overlap; `k = 1` (every watched minute counts) and `k = n`; stays at the very edges, minute 0 and minute `10^6`; and one evening with `5 · 10^4` students, where the per-piece count needs about `5 · 10^9` checks.

> **Note:** When a problem asks for two numbers, test each number with a case built only for it. Here the touching case targets the peak, and the exactly-`k` case targets the minutes. Mixing them hides bugs, because one right number makes the output look half right.

Why does our anti test stop the piece-by-piece count? One evening with `5 · 10^4` students has close to `10^5` cut points. For each piece the brute force checks all students, which is about `5 · 10^9` checks. Our wrong solution `wrong-slow-pieces.py` does exactly that and runs out of time, while the sweep sorts `10^5` events and walks them once.

### Interview follow-ups

- "Print the first minute when the peak is reached." Record `x` when `peak` grows; with leaves first, the first time `active` reaches the peak is exactly the first minute it holds.
- "Print the longest stretch of crowded minutes in a row." Track the current crowded run during the sweep.
- "Students arrive one by one and you must answer after each one." Then the events change all the time; you need an ordered map from time to `+1`/`-1` counts, or a segment tree over the minutes.
- "The stays are closed `[l, r]`." Then at the same minute arrivals must come **before** leaves, and lengths become `r - l + 1`.
- "Each student has a weight (some bring friends); the room is crowded when the total weight is at least `k`." Use `+w` and `-w` instead of `+1` and `-1`; nothing else changes.
- "Find the minute ranges, not the count." Record each piece `[prev, x)` with `active >= k`, and join neighbouring pieces.
- Related problems in this chapter: `mithai-oven-turned-away` (a fixed number of ovens, orders turned away when all are busy), `teachers-common-free-gaps` (minutes where nobody is busy: the case `k = 1`, turned inside out) and `mess-stove-total-minutes` (minutes covered by at least one stay).

**Reflection links a new idea to an old one: the sweep is a prefix sum over events; the running count you keep while walking the sorted events is the same running total you kept over a difference array.**
