## Problem

**Request `i` arrives at minute `r[i]` and needs `p[i]` minutes of typing. The clerk types one request at a time but may pause and switch at any moment. Print the smallest possible sum of the finishing minutes.**

```text
Input      Output
1          34
4
0 7
2 3
3 1
10 2
```

The best plan finishes the four requests at minutes 4, 6, 11 and 13, and `4 + 6 + 11 + 13 = 34`. The long request that arrives first (7 minutes) is paused twice: once for the 3-minute request and once for the 2-minute request that arrives at minute 10.

## Understand The Problem

Let's not jump to code. The heart of this problem is one word in the statement: **pause**. Without it, the clerk would have to commit to a request and finish it. With it, every minute is a fresh decision. If we understand what that freedom buys us, the solution is a short loop.

> **Note:** In an interview, when a scheduling problem says "jobs can be interrupted" (or "preempted"), ask at once whether switching costs anything. Here it costs nothing, and that is what makes a clean greedy possible. With a switching cost, the problem changes completely.

Let's break the statement into its **key parts**:

- Request `i` **arrives** at minute `r[i]`. It cannot be typed before that.
- It needs `p[i]` minutes of typing **in total**, possibly in several pieces.
- One request at a time. **Pausing and switching are free.**
- A request's **finishing minute** is when its last piece of typing ends.
- We minimise the **sum** of the finishing minutes of all requests.
- The sum can pass `2^31`: **64-bit**.

Before any logic, let's write the shape of the function we will fill in:

```python
def smallest_total(arrive, need):
    # arrive[i]: the minute request i arrives
    # need[i]: the minutes of typing it needs
    # return: the smallest sum of finishing minutes over all plans
    ...
```

We don't know the body yet. But we know it gets one day and returns one number.

### Questions about the input

- Can a request arrive at minute 0? **Yes.** The office opens at minute 0.
- Can several requests arrive at the same minute? **Yes.**
- Can there be gaps with nobody waiting? **Yes.** Then the clerk is idle.
- How big are the numbers? Arrivals up to **`10^9`**, typing up to **`10^6`** minutes, and up to **`4·10^4`** requests in a file.

### Questions about the plan

- Does the clerk have to finish a request once started? **No.** That is the whole point.
- Is idling ever useful when someone is waiting? **No.** Idling only pushes every later piece of work later.
- Do we print the plan? **No.** Only the smallest sum.

### Questions about the size of the answer

- How large can the sum be? Up to about `4·10^4` requests, each finishing by about `10^9 + 4·10^4 · 10^6`, so the sum stays below `2·10^15`. It needs a **64-bit** integer, but it fits easily, and it even stays below `2^53`, so a JavaScript `Number` is exact.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
requests (arrive, need): (0, 10), (1, 1)
no pause:   first done at 10, second done at 11   ->  21
with pause: first runs 0..1, second runs 1..2 (done at 2), first done at 11   ->  13
```

**Why this example?** It shows why pausing pays. The short request arrives one minute after the long one started. Making the short one wait 9 more minutes costs 9 in the sum. Pausing the long one costs it only 1 minute.

```text
requests: (0, 5), (3, 4)
at minute 3: the first has 2 minutes LEFT, the new one needs 4
finish the first (done at 5), then the second (done at 9)   ->  14
switch to the new one (done at 7), then the first (done at 9)  ->  16
```

**Why this example?** It shows what to compare. The new request (4 minutes) is shorter than the old one's **total** (5 minutes), but longer than what the old one has **left** (2 minutes). The work already done does not count any more. Only the work left decides.

```text
requests: (0, 3), (0, 1), (0, 2)
shortest first: done at 1, 3, 6   ->  10
```

**Why this example?** When everybody arrives together, the answer is the classic "shortest job first". Our rule must reduce to that.

We will use the first sample for the hand run: it has two pauses caused by arrivals, a request that finishes without a pause, and a request that is paused and continued twice.

Some observations:

- At any moment, the **sum** goes down by 1 for every request that we finish 1 minute earlier. So we want many requests finished early, and a request that is almost done is the cheapest one to finish.
- Between two **events** (an arrival or a finish), nothing new happens. The set of waiting requests is fixed. So decisions only matter at events.
- There are at most `2n` events: `n` arrivals and `n` finishes.

A quick **lower bound** helps to check answers by hand. A request cannot finish before `r[i] + p[i]`, even if it gets the clerk the moment it arrives. So the answer is at least the sum of `r[i] + p[i]`. In the first sample that is `7 + 5 + 4 + 12 = 28`, and the answer 34 is a little above it, because the requests overlap and some must wait. If your answer is ever below this bound, something is wrong; if it equals the bound, nobody waited at all.

What about requests that arrive at the **same minute**? The loop pushes all of them before it decides, because it pushes every request with `arrive <= time`. So a tie in arrival is handled like the burst example: the shortest goes first. Ties in work left can go either way, and the sum does not care.

### Brute force

The simplest correct idea is to try every plan. A plan is a choice, at every event, of which waiting request to type until the next event. Since nothing changes between events, this covers every sensible plan.

```python
def best(time, left):
    if all(x == 0 for x in left):
        return 0
    ...
    for j in waiting:
        run = min(left[j], nxt - time)
        # type j for run minutes, add its finishing minute if it is done
        cost = ... + best(time + run, new_left)
        res = min(res, cost)
    return res
```

Our `brute.py` does exactly this with memory of the states it has seen. With 6 requests it is fast; with 20 it already takes far too long, because the number of orders of finishing grows like `n!`.

Let's see the brute force think on `(0, 5)`, `(3, 4)`. At minute 0 only the first request is waiting, so there is one choice: type it until the next event, minute 3. At minute 3 both are waiting, the first with 2 left and the second with 4. The brute force tries both. Branch A types the first for 2 minutes (done at 5), then the second (done at 9): `5 + 9 = 14`. Branch B types the second for 4 minutes (done at 7), then the first (done at 9): `7 + 9 = 16`. It keeps 14. With `n` requests the tree has up to `n!` leaves, one per order of finishing, which is why we only run it on tiny tests to check the fast code.

The other slow idea is to simulate the right rule **one minute at a time**: every minute, give one minute of work to the request with the least work left. It gives correct answers, but the work alone adds up to `4·10^4 · 10^6 = 4·10^10` minutes, and the arrivals start as late as minute `10^9`. That is tens of seconds even in C++.

### Optimal

The rule, in one line: **always type the waiting request with the least work left.** Operating-system books call it "shortest remaining time first".

Why is it safe? Here is an **exchange argument** that works piece by piece. Take any plan `P`, and the first moment `T` where `P` types some request `y` while a waiting request `x` has **less work left** (`left[x] < left[y]`). From `T` on, `x` and `y` together use some set `S` of minutes: exactly `left[x] + left[y]` minutes, maybe spread out, maybe mixed with other requests.

Now **reassign** only those minutes. Give the first `left[x]` minutes of `S` to `x`, and the rest of `S` to `y`. Every other request keeps its minutes, so its finishing minute does not change. Both `x` and `y` are already waiting at `T`, and every minute of `S` is at `T` or later, so the new plan is valid. What happens to `x` and `y`?

- In the new plan, `y` finishes at the **last** minute of `S`. In the old plan, one of `x` and `y` also finished at the last minute of `S`. So the later finish is the same.
- In the new plan, `x` finishes at the `left[x]`-th minute of `S`. In the old plan, whichever of the two finished first needed at least `left[x]` minutes of `S` (`x` needs `left[x]`, and `y` needs `left[y] > left[x]`). So the earlier finish can only move earlier.

The sum of the two finishing minutes does not grow, and nothing else changes. Repeat this at every moment where `P` breaks the rule, and `P` turns into the greedy plan without ever getting worse. So the greedy plan is a best plan.

Here is the reassignment on a small picture. From minute `T = 3`, request `x` has 2 minutes left and `y` has 4. The old plan `P` types `y` first; another request `z` also gets minute 5.

```text
minute:      3  4  5  6  7  8  9
plan P:      y  y  z  y  y  x  x      x done at 10, y done at 8
minutes S:   *  *     *  *  *  *      the six minutes used by x and y
new plan:    x  x  z  y  y  y  y      x done at 5,  y done at 10
```

`z` keeps minute 5, so nothing changes for it. The six starred minutes are shared again: the first two go to `x`, the last four to `y`. The old finishing minutes were 10 and 8 (sum 18); the new ones are 5 and 10 (sum 15). The later finish stayed at the last starred minute, and the earlier finish moved from 8 down to 5.

> **Note:** This proof swaps **minutes**, not whole jobs. That is what pausing allows. When pausing is not allowed, you cannot cut a job into pieces, the proof breaks, and in fact no simple greedy is known to work: the problem without pauses is one of the hard ones.

Now, the rule talks about "every moment", but we cannot look at every minute. When can the answer to "who has the least work left?" change?

- When the current request **finishes**: it leaves, and the next smallest takes over.
- When a new request **arrives**: it may have less work than what the current one has left.
- In between, the current request's work left only goes **down**, so it stays the smallest.

So we only need to stop at arrivals and finishes. This is **sort by one key, heap by the other**: sort the requests by arrival minute, and keep a **min-heap of work left** for the requests that are waiting. The loop:

```python
while i < n or left:
    if not left and time < arrive[order[i]]:
        time = arrive[order[i]]
    while i < n and arrive[order[i]] <= time:
        heapq.heappush(left, need[order[i]])
        i += 1
    rem = heapq.heappop(left)
    nxt = arrive[order[i]] if i < n else None
    if nxt is None or time + rem <= nxt:
        time += rem
        total += time
    else:
        rem -= nxt - time
        time = nxt
        heapq.heappush(left, rem)
```

Take the request with the least work left. If it can finish before the next arrival, finish it and add its finishing minute. If not, type it until the next arrival, put it back with the smaller amount left (a **pause**), and let the next pass of the loop decide again with the newcomer in the heap. If the newcomer is longer than what is left, the paused request comes straight back to the top, and the "pause" costs nothing.

For example, with `(0, 5)` and `(1, 7)`: at minute 0 the loop types the first request until minute 1 and pushes it back with 4 left. At minute 1 the heap holds 4 and 7, so the same request is on top again and finishes at 5; the newcomer finishes at 12. The "pause" was only a stop to look at the newcomer. We could avoid it with an extra comparison, but the simple loop is already `O(n log n)`, and fewer special cases mean fewer bugs.

How many passes? Each pass either finishes a request (at most `n` times) or stops at an arrival (each arrival stops the loop at most once, because after the stop that arrival is pushed). So at most `2n` passes, each with `O(log n)` heap work.

Let's run it by hand on the first sample. Sorted by arrival: `(0, 7)`, `(2, 3)`, `(3, 1)`, `(10, 2)`.

```text
time  heap (left)  take  next arrival  what happens                    total
0     7            7     2             7 > 2 minutes: type 2, pause    0
2     3 5          3     3             3 > 1 minute: type 1, pause     0
3     1 2 5        1     10            done at 4                       4
4     2 5          2     10            done at 6                       10
6     5            5     10            5 > 4 minutes: type 4, pause    10
10    1 2          1     -             done at 11                      21
11    2            2     -             done at 13                      34
```

The sum is 34. Look at the request `(0, 7)`. It is paused at minute 2 with 5 left, waits while the shorter ones finish, runs from minute 6 to 10, is paused again with 1 left, and then finishes at 11, **before** the newcomer `(10, 2)`, because 1 minute left beats 2 minutes needed.

Now the second sample. Day 1, `(0, 10)` and `(1, 1)`:

```text
time  heap (left)  take  next arrival  what happens                    total
0     10           10    1             type 1, pause with 9 left       0
1     1 9          1     -             done at 2                       2
2     9            9     -             done at 11                      13
```

Day 2, `(0, 5)` and `(3, 4)`:

```text
time  heap (left)  take  next arrival  what happens                    total
0     5            5     3             type 3, pause with 2 left       0
3     2 4          2     -             done at 5                       5
5     4            4     -             done at 9                       14
```

On day 2 the "pause" at minute 3 changes nothing in the end: the paused request has only 2 minutes left, comes straight back to the top, and finishes. The code does not need a special case for that.

Day 3 has three requests of `10^6` minutes, all arriving at minute `10^9`. They finish at `1001000000`, `1002000000` and `1003000000`, and the sum is `3006000000`, more than `2147483647`. A 32-bit total would wrap around here.

A **wrong turn** worth seeing: "shortest first, but once you start, finish". It is the rule most people know, and it is right when everybody arrives together. With arrivals spread out, it fails on `(0, 10)`, `(1, 1)`: the clerk starts the long request at minute 0 because it is the only one, and the short one waits until 10. Sum 21 instead of 13. **Lesson: when switching is free, a decision made at one event is not a promise; re-decide at every arrival.**

A second wrong turn: "pause and switch, but compare the **total** typing each request needs". It treats `(0, 5)` as a 5-minute request for ever, so when `(3, 4)` arrives it switches, finishing at 7 and 9 for a sum of 16 instead of 14. **Lesson: work already done is gone. Compare what is left, and update it every time you pause.**

A third, smaller one: keeping the sum in a 32-bit `int`. Day 3 of the second sample already passes `2147483647`.

How did we gain confidence beyond the proof? We ran the brute force and the fast code side by side on thousands of random days with up to 7 requests, arrivals up to 30 and typing up to 20 minutes, and also against an even simpler checker that tries every single minute. All three agree on every day. The two wrong rules above both disagree with the brute force within a few dozen days, which is how their small counter-examples were found. This habit, "brute force first, then compare", is worth more than any single trick in this chapter.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the heap a **min-heap** of **work left**, not of total work? Yes.
- After a pause, do we push the **reduced** amount back? Yes.
- Do we finish the request when it ends **exactly** at the next arrival (`time + rem <= nxt`)? Yes. Either choice gives the same sum, but finishing avoids a useless pause.
- Do we jump `time` to the next arrival only when nobody is waiting? Yes.
- Are `time` and `total` 64-bit (`long long` / `long`)? Yes.

[[code-tabs]]

The C version writes its own min-heap, because C has no priority queue, and the JavaScript version uses a tiny heap class. In JavaScript the sum stays below `2^53`, so a plain `Number` is exact.

A few details differ between languages. In C++, `priority_queue` is a max-heap by default, so we pass `greater<long long>` to make it a min-heap. In Java, `PriorityQueue<Long>` is already a min-heap, and `poll()` returns the smallest. In Python, `heapq` works on a plain list and is a min-heap. In every language the requests are sorted by arrival once, and a single index `i` marks the next request that has not arrived yet. Reading the input fast matters too: a file can hold `4·10^4` requests, and `Scanner` in Java or `input()` in Python on every line would waste much of the time limit.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each frame is either a pause (the request on top is typed until the next arrival and goes back with less work left) or a finish (its finishing minute is added to the sum).

[[visual:clerk-dry-run]]

When you read the frames, keep an eye on two numbers: the work left of the request on top, and the next arrival. A pause frame always ends exactly at an arrival minute; a finish frame adds the new `time` to `total`. Between frames, `time` only moves forward, and the heap never holds a request that has not arrived yet.

### What is the time complexity?

Sorting is `O(n log n)`. The loop makes at most `2n` passes, each with a constant number of heap operations, `O(log n)` each. So the time complexity is `O(n log n)` per day, and `O(N log N)` over the file, with `N ≤ 4·10^4`. It does not depend on how large the minutes are.

### What is the space complexity?

The sorted order and the heap: `O(n)`.

### Interesting observations

- The number of pauses is at most the number of arrivals. Each arrival can interrupt the current request at most once.
- A paused request is never **overtaken** by a request that arrived earlier than the pause and had more work: the heap order only changes when new requests arrive.
- When all `r[i] = 0`, the loop never pauses and the rule becomes "sort by `p` and run in that order". That is the shortest-job-first rule, and the lesson's ratio rule `t / w` with all weights equal to 1.
- The **sum of finishing minutes** and the **sum of waiting minutes** (`finish - arrive`) differ by `sum of r[i]`, a fixed number. So the same plan minimises both. That is why the story can talk about waiting.
- Two requests with the same work left can be served in either order: the sum is the same.
- The rule never looks at **when** a request arrived once it is waiting. A request that has waited for hours gets no priority over a newcomer with less work. That is good for the sum, but in a real office it could feel unfair, and that is why real systems mix this rule with a limit on waiting.

### Why only arrivals and finishes matter, once more

Suppose the clerk is typing request `x`, which has the least work left, and no one arrives for a while. Every minute, `left[x]` goes down by 1 and every other request's work stays the same. So `x` stays the smallest until it finishes or someone new arrives. That is why the loop can jump from event to event, and why it makes at most `2n` decisions even when the day lasts `10^9` minutes.

### A note on the word "greedy"

This rule looks short-sighted: it only cares about the request on top right now. Yet the proof shows it is the best over the whole day. That is the special thing about a correct greedy: a local choice that never needs to be undone. In the trading and slab problems of this chapter, you will meet greedy rules that do need an undo; here, the freedom to pause already plays that role.

### Common mistakes

- Never pausing (non-preemptive shortest first): `(0, 10)`, `(1, 1)` gives 21 instead of 13.
- Comparing total work instead of work left: `(0, 5)`, `(3, 4)` gives 16 instead of 14.
- Pushing the original `p` back after a pause, instead of the smaller amount left.
- A 32-bit sum: three requests finishing after minute `10^9` already overflow.
- Stepping minute by minute: about `4·10^10` steps on the large tests.
- Forgetting to jump over idle gaps, so `time` stays behind an arrival and the loop pops from an empty heap.

### How the tests catch each mistake

The anti tests are built on purpose. Long requests that arrive one minute before a burst of short ones punish the "never pause" rule. Long requests that are almost done when a medium request arrives punish "compare total work". Late arrivals near `10^9` with long typing push the sum far past `2^31`. And large days with `10^6`-minute requests make a minute-by-minute simulation run for many seconds.

### Edge cases our tests check

A single request; two requests arriving together; a request arriving exactly when another finishes; long idle gaps between arrivals; everyone arriving at minute 0; arrivals at minute `10^9`; requests of 1 minute and of `10^6` minutes on the same day; and thousands of small days in one file.

### Interview follow-ups

- "Print the order in which requests finish." Store the request number with its work left in the heap, and print it at each finish.
- "Each request has an importance `w`, minimise the sum of `w` times the finishing minute." With pausing and arrivals, this weighted version is a hard problem: no fast exact method is known. Without arrivals (everyone at minute 0) it is the lesson's `t / w` rule.
- "Pausing is not allowed." Also a hard problem with arrivals. A good answer in an interview is to say so, and offer the greedy as a heuristic.
- "Two clerks." With pausing, even the two-clerk version needs more care; say that the single-clerk proof swaps minutes on one timeline and does not carry over directly.
- "Minimise the largest waiting time instead of the sum." That is a different goal: serve in arrival order (first come, first served) to minimise the largest `finish - arrive`.
- "Requests arrive live, and you do not know the future." Our loop never looks at a request before it arrives; it only needs to know the time of the next arrival to plan a stop, and even without that it could stop at each arrival as it happens. So the rule works online, which is why operating systems can use it.

**Reflection: when work can be cut into pieces for free, the exchange argument can swap single minutes instead of whole jobs, and the best rule becomes "least work left first"; a heap of work left and a stop at every arrival make it run in `O(n log n)`.**
