## Problem

**`n` jobs arrive at times `a[i]`, each needs `d[i]` minutes and has a priority `p[i]`. One server runs one job at a time, without stopping it. When free, it starts the waiting job with the highest priority, then the earliest arrival, then the smallest number; if nobody waits, it is idle until the next arrival. Print the run order and the total waiting time.**

```text
Input                 Output
5                     1 3 2 5 4
0 3 2                 5
2 2 5
1 1 5
10 2 1
10 1 4
```

Job 1 runs from 0 to 3. Jobs 2 and 3 have the same priority, but job 3 arrived first, so it runs next. After job 2 the server is idle until 10, when jobs 4 and 5 arrive together, and job 5 is more urgent.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** Scheduling questions in interviews hide most of their difficulty in small words: "at the same moment", "already arrived", "cannot be stopped", "idle". Before you write anything, ask what happens at each of those moments, and write the answers down as rules.

Let's break the statement into its **key parts**:

- A job is **ready** at time `t` if `a[i] ≤ t` and it has not run yet.
- The server is **non-preemptive**: a running job always finishes, even if a more urgent job arrives.
- When free, it picks the ready job by **three keys**: priority (high first), arrival (early first), number (small first).
- If no job is ready, it is **idle until the next arrival**.
- A job's **wait** is `start - a[i]`. We print the order and the **sum of waits**.
- `n` up to `50000`, arrivals up to `2 · 10^9`, running times up to `1000`, priorities up to `100`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
vector<int> runOrder(const vector<long long>& a, const vector<long long>& d, const vector<int>& p, long long& wait);
```

We do not know the method yet, but we know what goes in and what comes out.

### Questions about the input

- Are jobs listed in arrival order? **No.** They come in any order, so job numbers say nothing about arrival.
- Can several jobs arrive at the same moment? **Yes.**
- Can a job arrive exactly when another one finishes? **Yes.** Then it is ready at once.
- Can two jobs be equal in priority and arrival? **Yes.** Then the smaller number wins.
- Can the first job arrive after time 0? **Yes.** The server is idle until then.

### Questions about the output

- Two lines? **Yes**: the order, then the total wait.
- Can the total wait be 0? **Yes**, if every job starts the moment it arrives.
- Does it fit in 32 bits? **No.** `50000` jobs arriving at once, each `1000` minutes long, make about `1.25 · 10^12` minutes of waiting.

### Questions about the speed

- How many times is the server free? **`n` times**, once per job.
- Can we scan all jobs each time? **No.** That is `n²`, `2.5 · 10^9` checks.
- Can we move the clock one minute at a time? **No.** Idle gaps can be `2 · 10^9` minutes long.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
jobs (a d p): 1:(0 3 2) 2:(2 2 5) 3:(1 1 5) 4:(10 2 1) 5:(10 1 4)  ->  1 3 2 5 4, wait 5
```

**Why this example?** It is the first sample, and it has every rule in it: a job running while urgent jobs arrive, a tie in priority broken by arrival (job 3 before job 2, although 2 is the smaller number), an idle gap, and two jobs arriving together after the gap.

```text
jobs: 1:(0 5 1) 2:(1 1 9) 3:(2 1 9)  ->  1 2 3, wait 8
```

**Why this example?** Jobs 2 and 3 are much more urgent than job 1, but they arrive after job 1 has started. Nothing can stop job 1, so they wait. Waits: job 1 waits 0, job 2 from 1 to 5 is 4, job 3 from 2 to 6 is 4.

```text
jobs: 1:(10 1 1) 2:(10 1 9) 3:(0 1 1)  ->  3 2 1, wait 1
```

**Why this example?** After job 3 the server is idle until 10. At 10, **two** jobs arrive. A program that jumps to 10 and grabs just the first job it sees runs job 1, but job 2 is more urgent and was there at the same moment.

Some observations:

- The server's life is a list of events: a job starts, a job ends. Between events nothing interesting happens, so we can jump from one event to the next.
- At each start, the choice depends only on the ready jobs. Jobs that have not arrived do not exist yet.
- The ready set changes in two ways: jobs **join** as time passes, and the chosen job **leaves**. That is a set where we keep adding items and keep taking out the best: a heap.
- To know which jobs join as time passes, we need the jobs in **arrival order**: sort them once.

### Brute force

The most direct idea: keep a clock `t`. Each time the server is free, look at every job; among those with `a[i] ≤ t` that have not run, pick the best by the three keys. If none is ready, set `t` to the smallest arrival among the jobs not yet run.

```python
for _ in range(n):
    ready = [i for i in range(n) if not ran[i] and a[i] <= t]
    if not ready:
        t = min(a[i] for i in range(n) if not ran[i])
        ready = [i for i in range(n) if not ran[i] and a[i] <= t]
    i = min(ready, key=lambda x: (-p[x], a[x], x))
    ran[i] = True
    wait += t - a[i]
    t += d[i]
```

On the first sample: at `t = 0` only job 1 is ready; it runs, `t = 3`. Ready: jobs 2 and 3, keys `(-5, 2, 2)` and `(-5, 1, 3)`: job 3 wins, wait 2, `t = 4`. Job 2, wait 2, `t = 6`. Nothing ready: jump to 10. Ready: jobs 4 and 5; job 5 wins, wait 0, `t = 11`. Job 4, wait 1. Order `1 3 2 5 4`, wait 5. Correct.

The key `(-p, a, number)` turns the three rules into one tuple: the smallest tuple is the best job. The minus sign makes "high priority first" into "small key first".

The brute force is correct but scans all `n` jobs for each of the `n` starts: `2.5 · 10^9` checks for `n = 50000`. Our anti test with all jobs arriving early is exactly that bad.

### Optimal

Two changes make it fast:

1. **Sort the jobs by arrival** (ties by number). A pointer `ptr` walks this list; every job before `ptr` has already joined.
2. **Keep the ready jobs in a min-heap** by the key `(-p, a, number)`. Choosing the best is a pop.

The loop, once per job:

1. If the heap is empty and the next job arrives after `t`, **jump**: `t = a[next]`.
2. **Let in** every job with `a ≤ t`: push it, move `ptr`.
3. **Pop** the best job `i`. Add `t - a[i]` to the wait. Set `t = t + d[i]`. Write `i` in the order.

```python
def run_order(a, d, p):
    n = len(a)
    order = sorted(range(n), key=lambda x: (a[x], x))
    heap = []
    t = 0
    ptr = 0
    wait = 0
    done = []
    while len(done) < n:
        if not heap and a[order[ptr]] > t:
            t = a[order[ptr]]
        while ptr < n and a[order[ptr]] <= t:
            j = order[ptr]
            heapq.heappush(heap, (-p[j], a[j], j))
            ptr += 1
        negp, arr, i = heapq.heappop(heap)
        wait += t - a[i]
        t += d[i]
        done.append(i + 1)
    return done, wait
```

The order of steps 1 and 2 matters. We jump first, and only then let in **everybody** who has arrived by the new `t`. That way, jobs that arrive together after an idle gap are all in the heap before the choice is made.

Why can the heap never be empty at step 3? If it was empty at step 1, we jumped to the next arrival, so at least that job joins in step 2. If it was not empty, it still is.

Let's run it by hand on the first sample, from index 0. Sorted by arrival, the jobs (as indices from 0) are `0, 2, 1, 3, 4` with arrivals `0, 1, 2, 10, 10`:

```text
t before  jump?     joins               heap after joins (key: -p, a, idx)      run   wait   t after
0         no        idx 0               (-2,0,0)                                 1     0      3
3         no        idx 2, idx 1        (-5,1,2) (-5,2,1)                        3     2      4
4         no        -                   (-5,2,1)                                 2     2      6
6         yes: 10   idx 3, idx 4        (-4,10,4) (-1,10,3)                      5     0      11
11        no        -                   (-1,10,3)                                4     1      13
```

The order is `1 3 2 5 4` and the total wait is `0 + 2 + 2 + 0 + 1 = 5`. Row 2 shows the tie: both keys start with `-5`, and the second key, arrival `1` against `2`, puts job 3 first. Row 4 shows the jump: the heap was empty at `t = 6`, so `t` became 10, and both jobs arriving at 10 joined before the pop.

Now the second sample: jobs `1:(1000000000 5 1)`, `2:(1000000000 5 9)`, `3:(999999999 1 1)`. At `t = 0` the heap is empty and the first arrival is 999999999: jump. Job 3 joins and runs, wait 0, `t = 1000000000`. Jobs 1 and 2 join; job 2 has priority 9 and runs, wait 0, `t = 1000000005`. Job 1 runs, wait 5. Order `3 2 1`, wait 5.

### A hand run with every tie rule

The samples use the arrival rule but never the last rule, "smaller number first". Let's run a case where all three keys are needed: `1:(0 4 1)`, `2:(1 1 3)`, `3:(2 1 3)`, `4:(1 1 3)`, `5:(1 1 5)`.

```text
t before  joins (by arrival, then idx)   heap keys after joins                     run   wait   t after
0         idx 0                          (-1,0,0)                                  1     0      4
4         idx 1, idx 3, idx 4, idx 2     (-5,1,4) (-3,1,1) (-3,1,3) (-3,2,2)       5     3      5
5         -                              (-3,1,1) (-3,1,3) (-3,2,2)                2     4      6
6         -                              (-3,1,3) (-3,2,2)                         4     5      7
7         -                              (-3,2,2)                                  3     5      8
```

Job 5 wins on priority alone. Jobs 2, 4 and 3 all have priority 3. Jobs 2 and 4 arrived at 1 and job 3 at 2, so job 3 is last. Between jobs 2 and 4 everything is equal except the number, so job 2 goes first. The order is `1 5 2 4 3`, and the total wait is `0 + 3 + 4 + 5 + 5 = 17`. If your key leaves out any one of the three parts, one of these lines changes.

> **Note:** This "clock plus heap" loop is the lesson's event-loop simulation. The clock never moves by small steps: it moves either to the end of a job (`t += d`) or to the next arrival (`t = a[next]`). Those are the only moments when anything can change.

### Wrong turns

A first wrong turn is the idle loop `t += 1`. When nobody is waiting, the code moves the clock one minute and checks again. It is correct, and on small tests it is fine, but the second sample alone has an idle gap of `999999999` minutes. **Lesson: in a simulation, jump straight to the next event; never walk through empty time.**

A second wrong turn is to break ties in priority by the job number only. The job numbers are not in arrival order, so on the first sample this runs job 2 before job 3, giving `1 2 3 5 4`. **Lesson: when a statement lists several tie rules, put every one of them in the key, in the given order.**

A third wrong turn is to jump to the next arrival and let in **only that job**, then pop. On `1:(10 1 1) 2:(10 1 9) 3:(0 1 1)`, after job 3 the code jumps to 10, lets in job 1 (first in sorted order) and runs it, although job 2, more urgent, arrived at the same moment. **Lesson: after a jump, let in everything that has arrived by the new time, then choose.**

A fourth wrong turn is an `int` total wait. In our dense tests, `50000` jobs arrive within the first `2000` minutes and each runs for about `750` minutes; the total wait is close to `10^12`. **Lesson: a sum over many waits needs 64 bits even when each wait fits in 32.**

A fifth wrong turn is the brute force itself, `O(n²)`, which runs out of time on the same dense tests.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are the jobs sorted by arrival, ties by number? Yes.
- Is the heap key `(-p, a, number)`, smallest first? Yes, or a comparator that does the same.
- Do we jump only when the heap is empty **and** the next arrival is after `t`? Yes.
- After a jump, do we let in every job with `a ≤ t`, with a `while`, not an `if`? Yes.
- Is the wait added before `t` moves? Yes: the job starts at `t`.
- Is the total wait 64-bit? Yes.

A few notes on the languages:

- **C++**: `priority_queue<tuple<int, long long, int>, vector<...>, greater<...>>` with `(-p, a, i)`. Tuples compare left to right, so the three rules need no comparator.
- **Java**: a `PriorityQueue<Integer>` of job indices with a comparator that compares `p` the other way round, then `a`, then the index, each with `Integer.compare` or `Long.compare`. Never `p[y] - p[x]`; here it would not overflow, but the habit is what breaks other problems.
- **Python**: a tuple `(-p[j], a[j], j)` in `heapq` does everything.
- **C**: a heap of indices with a `first(i, j)` function that holds the three rules, and `qsort` for the arrival order.
- **JavaScript**: the same array heap with a `first` function. All times stay far below `2^53`.

[[code-tabs]]

Every version has the same three parts in the loop: jump if idle, let in everyone who has arrived, run the best.

## Testing / Reflection

Let's watch the code on the first sample, step by step: jobs join the waiting room as the clock passes their arrival, the best one runs, and the clock jumps over the idle gap.

[[visual:server-queue-dry-run]]

### What is the time complexity?

Sorting the jobs costs `O(n log n)`. Every job is pushed once and popped once, `O(log n)` each. The jump and the pointer move at most `n` times in total. So the time complexity is **O(n log n)**.

| method | time | dense anti test, `n = 50000` |
|---|---|---|
| scan all jobs at each start | `O(n²)` | `2.5 · 10^9` checks: TLE |
| heap, but `t += 1` while idle | `O(n log n + T)` | up to `2 · 10^9` idle steps: TLE |
| heap with jumps | `O(n log n)` | about `50000 · 16 · 2 = 1.6 · 10^6` heap steps |

Here `T` is the largest arrival time. A solution that is fast on busy tests can still fail on quiet ones, and that is what the idle-step bug does.

### What is the space complexity?

The sorted order, the heap and the answer each hold at most `n` items: **O(n)**.

### Why the simulation is right

The loop keeps one promise: **at the top of each round, the heap holds exactly the jobs that have arrived by `t` and have not run**. At the start, `t = 0` and the heap is empty, and the first round lets in the jobs at 0. In a round, the jump only happens when the heap is empty, so no ready job is skipped; the `while` then lets in every job with `a ≤ t`, which keeps the promise for the new `t`. Popping removes the job that runs. Moving `t` to `t + d` is correct because the job cannot be stopped; any job that arrives during it is let in at the start of the next round, before the next choice. So every choice is made among exactly the right jobs, with exactly the right key.

### A quick check for the total wait

Here is a cheap way to check the second line of your output by hand. Each wait is `start - a[i]`, so the total wait is **the sum of the start times minus the sum of the arrival times**. In the first sample the jobs start at `0, 3, 4, 10, 11` (in run order) and arrive at `0, 1, 2, 10, 10`. The starts add up to 28, the arrivals to 23, and `28 - 23 = 5`, the expected total. If your total is off, print the start times and compare them with a hand run; the bug is almost always one wrong start, and the place where it goes wrong shows which rule your code breaks.

### Reading the code once more

Read the loop as three sentences. "If nobody is here, wait for the next person to walk in." "Let in everyone who is at the door." "Serve the most urgent, and the clock moves on by their time." The first sentence is the jump, the second is the pointer over sorted arrivals, and the third is the heap. Almost every event simulation in contests has this shape: a sorted list of future events, a heap of things that are ready now, and a clock that jumps.

### Where this shows up for real

Real operating systems run exactly this kind of loop, with more rules. A print server in a college office takes print jobs with a priority (the principal's notice before a student's notes) and cannot stop a page in the middle. A hospital's X-ray room takes the most serious case among those waiting, and the patient on the table is not sent away when a new one arrives. A build server in a software company runs the most urgent build first and never kills a build halfway. In all of them, the questions from this problem come back: what happens when two requests tie, what happens when nobody is waiting, and how much waiting does the rule cause in total? The heap answers "who is next?" in `O(log n)`, and the clock jumps so that quiet hours cost nothing.

### Interesting observations

- The priority rule is about urgency, not about the smallest total wait. A long urgent job can make many short jobs wait. If the goal were the smallest total wait, the lesson's shortest-job-first rule would be the right one.
- If all priorities are equal, the order is simply "first come, first served", ties by number.
- If all jobs arrive at time 0, there is no idle time and the order is just the jobs sorted by the key.
- A job never waits while the server is idle: idle time only happens when the heap is empty.
- Job numbers matter only for full ties. Two jobs with the same priority and arrival are told apart by their numbers, and nothing else.
- The server always finishes its last job by `max(a) + sum(d)`: after the last arrival it is never idle again.

### How to test your own code

Before you submit, try these small cases by hand:

- The first sample: must print `1 3 2 5 4` and `5`. Ties by number print `1 2 3 5 4`.
- `1:(10 1 1) 2:(10 1 9) 3:(0 1 1)`: must print `3 2 1` and `1`. Letting in one job after a jump prints `3 1 2`.
- `1:(0 5 1) 2:(1 1 9) 3:(2 1 9)`: must print `1 2 3` and `8`.
- `1:(0 1000 1) 2:(1000 1 100)`: must print `1 2` and `0`. Job 2 arrives exactly when the server becomes free.
- Four identical jobs `(3 2 5)`: must print `1 2 3 4` and `12`.

Then compare with the brute force on a few hundred random tests with arrivals from 0 to 12, running times from 1 to 4 and priorities from 1 to 4. Small numbers make many jobs arrive together and many equal priorities, which tests all three tie rules.

### How our anti tests are built

One anti test packs `50000` jobs into the first `2000` minutes: the scan-everything solution checks `2.5 · 10^9` jobs and the total wait passes `2^31`. Another spreads `40000` jobs over `2 · 10^9` minutes, so the server is idle most of the time, and a clock that steps by one minute never finishes. A third uses priorities from 1 to 3 and arrivals from 0 to 50, so ties are everywhere and every tie rule is used. The last sends jobs in bursts that arrive at the same moment after long idle gaps, which catches the "let in one job after a jump" bug.

### Common mistakes

Most of these are not heap mistakes at all. They are mistakes about time: when the clock moves, by how much, and who is let in at each moment. Write the three rules of the loop as comments first, then the code under them.

- Moving the clock by 1 while idle.
- Jumping to the next arrival with an `if` that lets in only one job.
- Forgetting the arrival key, or putting the keys in the wrong order.
- A max-heap by priority that forgets to flip the arrival key: "high priority first" but also "**early** arrival first".
- Letting a job in only when `a < t` instead of `a ≤ t`, so a job that arrives at the moment the server is free is missed.
- Adding the wait after moving `t`, which counts the job's own running time as waiting.
- An `int` total wait.

### Edge cases our tests check

One job at time 0 and one at `2 · 10^9`; two jobs at the same moment; an urgent job that must wait for a running one; four identical jobs; two jobs arriving together after an idle gap; equal priorities where arrival and number disagree; a job arriving exactly when the server becomes free; idle time between every pair of jobs; `50000` jobs queued at once with a total wait near `10^12`; and long idle gaps.

### Interview follow-ups

- "The server **can** stop a running job when a more urgent one arrives." Now the events also include arrivals during a run. Keep each job's remaining time; at every arrival, compare the running job with the heap's top, and push the running job back if it loses.
- "There are `m` identical servers." Keep a second heap of servers by the time they become free. The next event is the earliest of "a server becomes free" and "a job arrives".
- "Print each job's start time." Record `t` at the moment of the pop.
- "Priorities grow while a job waits (ageing), so no job waits forever." The key now changes with time. One simple way: priority = `p + (t - a) / K`, and since every waiting job ages at the same rate, comparing `p - a / K` gives the same order at any `t`, so the key is fixed again.
- "Minimise the total waiting time instead." Then the rule should be shortest-job-first, and the priorities are ignored; that is the lesson's print shop.

**Reflection: an event simulation is a sorted list of things that will happen, a heap of things that are ready now, and a clock that jumps from event to event. Put every tie rule in the heap's key, and let in everyone who has arrived before you choose.**
