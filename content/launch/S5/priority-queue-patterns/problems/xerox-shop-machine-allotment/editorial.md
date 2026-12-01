## Problem

**There are `m` machines numbered `1..m` and `n` jobs, job `j` arriving at minute `s[j]` and needing `d[j]` minutes. Serve the jobs by arrival minute (ties: smaller job number). A job takes the free machine with the smallest number; if none is free, it waits for the machine that frees first (ties: smaller number). Print the total waiting time, the minute the last job ends, and the machine with the most jobs (smallest on ties).**

```text
Input        Output
1            6 11 1
6 2
2 4
0 5
4 2
1 3
9 2
4 1
```

Sorted by arrival, the jobs are job 2 (minute 0), job 4 (1), job 1 (2), job 3 (4), job 6 (4) and job 5 (9). Jobs 1, 3 and 6 wait 2, 1 and 3 minutes: 6 in total. The last job ends at minute 11. Machine 1 prints 4 jobs and machine 2 prints 2.

## Understand The Problem

Let's not jump to code. This statement has many small rules, and each rule is a place where a quick program can go wrong. If we understand the problem with a system first, we make fewer mistakes later.

> **Note:** In an interview, read every tie rule aloud and ask about it before you write code. "Smallest free number" and "frees first" sound alike, but they pick different machines, and that difference is exactly what the tests check.

Let's break the statement into its **key parts**:

- Jobs are served in order of **arrival minute**, and on a tie by **job number**. The input is **not sorted**, so we must sort.
- At a job's turn, look at the machines that are **free at its arrival minute**, which means their free minute is `≤ s[j]`.
- If some are free, take the **smallest number** among them, and start at `s[j]`: no wait.
- If none is free, take the machine whose free minute is the **smallest**, the smaller number on a tie, and start at that free minute.
- A job **never stops** once it starts.
- Output **three numbers** per day: total wait, last end, busiest machine (smallest number on a tie).
- The total wait can be huge: **64-bit**.

Before any logic, let's write the shape of the function we will fill in:

```python
def run_shop(m, arrive, dur):
    # m: the number of machines, numbered 1..m
    # arrive[j], dur[j]: the arrival minute and the length of job j (0-based here)
    # return: (total waiting minutes, minute the last job ends,
    #          machine with the most jobs, the smallest one on ties)
    ...
```

We don't know the body yet. But we know it reads one day and returns three numbers.

### Questions about the input

- Can a day have one job? **Yes.** One machine? **Yes.**
- Can `m` be bigger than `n`? **Yes.** Then many machines stay idle the whole day.
- Are the jobs sorted by minute? **No.** That is on purpose.
- Can two jobs arrive in the same minute? **Yes.** Then the job number decides.
- How big are the numbers? Minutes **up to `10^9`**, lengths **up to `10^6`**, and **up to `10^5`** jobs and machines.

### Questions about the rules

- If a machine frees at minute 5 and a job arrives at minute 5, is the machine free? **Yes.** "Free at minute `x`" means it can start a job at `x`.
- Can a later job start before an earlier one? Think about it: if job A waited, every machine was busy at A's minute, and A took the one that frees first. Any machine that a later job B finds free must have freed at or after A's start. So **B never starts before A**. The order of serving is also the order of starting.
- When a job waits, can it choose a machine other than the one that frees first? **No.** It takes the first one that frees.

### Questions about the order of work

- Do we need to know the future when we serve a job? **No.** Each job's machine depends only on the jobs before it in the sorted order. So one pass, in sorted order, is enough.
- Do we need the start minute of every job? **Not for the output.** We need it only to add the wait and to push the machine back. Keeping a running total, a running maximum and a count per machine is enough.
- Do days share anything? **No.** Every day starts with all machines free at minute 0. Our files hold up to `10^4` days, so heaps or counts kept from an earlier day give wrong answers fast.

### Questions about the output

- The total wait: up to about `5 · 10^15` in our limits (one machine, `10^5` jobs of `10^6` minutes, all at minute 0). That is far above `2147483647`, but below `2^53`, so a JavaScript number is still exact.
- The last end: up to about `10^9 + 10^5 · 10^6 ≈ 1.0 · 10^11`. Also 64-bit.
- The busiest machine: a number from 1 to `m`. A machine with zero jobs can still be the answer only if every machine has zero jobs, which cannot happen since `n ≥ 1`.

> **Note:** Questions are short but important; if one answer changes, the solution changes. If machines that freed at minute 5 were not free at minute 5, many of our expected outputs would change.

Now we understand the input and the output. Let's move towards a solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
m = 1, jobs (0, 1)                ->  0 1 1
```

**Why this example?** It is the easiest one: one job, one machine, no wait. It reminds us that the answer for "last end" is `s + d`, and that the busiest machine is 1.

```text
m = 1, jobs (5, 4) (2, 1) (5, 1)  ->  4 10 1
```

**Why this example?** It tests the **order**. Sorted by (minute, number), it is job 2 at minute 2 (ends at 3), job 1 at minute 5 (ends at 9), job 3 at minute 5, which waits 4 minutes until 9 and ends at 10. If job 3 went before job 1, the wait would be 1, not 4.

```text
m = 3, jobs (0, 10) (0, 2) (0, 5) (20, 1)  ->  0 21 1
```

**Why this example?** It tests the **free machine rule**. At minute 20, all three machines are free. Machine 2 freed first, at minute 2. But the rule is "smallest free number", so machine 1 gets the job, and machine 1 is the busiest with 2 jobs.

```text
m = 3, jobs (0, 10) (0, 10) (0, 1) (1, 1) (2, 1)  ->  0 10 3
```

**Why this example?** Machine 3 is the busiest: it prints the three short jobs. The busiest machine is not always machine 1, so the counting must be real.

We will use the first sample for the hand run: it has free starts and waits, two jobs in the same minute, unsorted input, and a moment where both machines are free again.

Some observations:

- Each job needs **two questions** answered: "what is the smallest free number?" and, if there is none, "which busy machine frees first?".
- Machines only change state at two moments: a job **starts** (free to busy), and a job's end minute **passes** (busy to free).
- The minutes of the jobs we serve never go down, because we serve in sorted order. So once a machine is free at minute `s`, it is free for every later job's minute too, until we give it a new job.

### Brute force

The most direct idea: keep `free_at[k]`, the minute machine `k` becomes free (0 at the start). Sort the jobs. For each job, scan the machines from 1 to `m`. The first `k` with `free_at[k] ≤ s` is the answer if it exists. If not, scan again for the smallest `free_at[k]`, the smaller `k` on a tie.

Let's run it from index 0 on the first sample, `m = 2`. Each row shows `free_at` before the job and the choice.

```text
job  s  d   free_at[1] free_at[2]   choice                      wait
2    0  5       0          0        machine 1 is free           0
4    1  3       5          0        machine 2 is free           0
1    2  4       5          4        none free; 2 frees at 4     2
3    4  2       5          8        none free; 1 frees at 5     1
6    4  1       7          8        none free; 1 frees at 7     3
5    9  2       8          8        machine 1 is free           0
```

The waits are 2, 1 and 3: total 6. The ends are 5, 4, 8, 7, 8 and 11: the last is 11. Machine 1 got jobs 2, 3, 6 and 5. This matches the expected output `6 11 1`.

The cost is `O(m)` per job, so `O(n · m)` in total. For `n = m = 10^5` that is `10^10` steps. Our anti tests have 70000 jobs and 50000 machines, about `3.5 · 10^9` steps: too slow even in C++.

Let's look at the **complexity boxes**:

- `O(n log n)`: sorting, or a heap with one push and one pop per job. Sorting we need anyway.
- `O(n)`: one pass with `O(1)` per job. Hard here: "smallest free number" changes all the time.
- `O(n · m)`: what we have.

Both questions are of the kind "which is the smallest, while the set keeps changing?". That is a heap's job.

> **Note:** Don't decide yet which observation will help; look at all of them. The one about minutes never going down is the one that lets us release machines once and forget them.

### Optimal

Let's try the simplest heap first.

**Wrong turn: one heap of `(free minute, number)`.** Push all machines as `(0, k)`. For each job, pop the top, start at `max(s, free minute)`, and push `(start + d, k)` back. This is how the lesson's ticket counters work, and it is very tempting.

Run it on day 1 of the second sample, `m = 3`, jobs `(0, 10) (0, 2) (0, 5) (20, 1)`. The first three jobs go to machines 1, 2 and 3, which become free at 10, 2 and 5. At minute 20 the heap top is `(2, 2)`: machine 2, which freed first. So machine 2 gets the job, and machine 2 is the busiest.

**But this is a wrong answer!** All three machines are free at minute 20, and the rule says the **smallest free number**, machine 1. The heap sorted the free machines by **when** they became free, which the rule does not care about. The lesson for our toolbox: **one heap answers one question. If the rule asks two different questions, use two heaps.**

So let's keep the two groups apart:

- `free`: a min-heap of **machine numbers** of free machines. Its top answers "smallest free number".
- `busy`: a min-heap of **pairs `(free minute, number)`** of busy machines. Its top answers "which frees first, the smaller number on a tie". Pairs compare the first field and then the second, so the tie rule comes for free.

Now the moment a busy machine turns free must be handled. Before we serve a job at minute `s`, we **release** every busy machine whose free minute is `≤ s`: pop it from `busy` and push its number into `free`. Since the minutes of our jobs never go down, a released machine stays free for every later job until it gets one. Each machine is released once per job it finishes, so the releases cost `O(n log m)` in total.

**A second wrong turn: forgetting to sort.** If we serve the jobs in input order, a job written early but arriving late takes a machine first, and a job that really came earlier is made to wait. Try the example `(5, 4) (2, 1) (5, 1)` on one machine in input order: job 1 runs from 5 to 9, job 2 arrives at 2 but finds the machine taken until 9 and waits 7. The true total is 4; this gives 7 plus more. **Sort by `(minute, job number)`**, because the problem orders by those two keys.

A **recap** of what we have:

1. Sort job indices by `(s, j)`.
2. `free` holds all numbers `1..m` at the start; `busy` is empty.
3. For each job: release busy machines with free minute `≤ s`; then take the top of `free` if it exists (start `s`), else the top of `busy` (start at its free minute); push `(start + d, number)` into `busy`; add `start − s` to the total; count the job for the machine; update the last end.
4. At the end, find the machine with the most jobs, the smallest number on a tie.

Here is the pseudocode:

```text
sort jobs by (s, index)
free = heap of 1..m, busy = empty heap of (minute, number)
for each job (s, d) in that order:
    while busy not empty and busy.top.minute <= s:
        move busy.top.number into free
    if free not empty:
        k = pop free;          start = s
    else:
        (minute, k) = pop busy; start = minute
    push (start + d, k) into busy
    total_wait += start - s;  count[k] += 1;  last_end = max(last_end, start + d)
busiest = smallest k with the largest count[k]
```

Let's run it by hand on the first sample, `m = 2`, starting from index 0 of the sorted jobs.

```text
job 2  s=0 d=5   release: none         free {1,2}  take 1, start 0   busy {(5,1)}
job 4  s=1 d=3   release: none         free {2}    take 2, start 1   busy {(4,2),(5,1)}
job 1  s=2 d=4   release: none         free {}     pop (4,2), start 4, wait 2
                                                                     busy {(5,1),(8,2)}
job 3  s=4 d=2   release: none (5 > 4) free {}     pop (5,1), start 5, wait 1
                                                                     busy {(7,1),(8,2)}
job 6  s=4 d=1   release: none         free {}     pop (7,1), start 7, wait 3
                                                                     busy {(8,1),(8,2)}
job 5  s=9 d=2   release: (8,1) (8,2)  free {1,2}  take 1, start 9   busy {(11,1)}
```

Total wait `2 + 1 + 3 = 6`, last end 11, machine 1 has 4 jobs. The same as the brute force and the expected output. Look at the last row: both machines freed at minute 8, both were released, and the **smallest number**, 1, won.

Notice job 3 and job 6. Both arrive at minute 4; job 3 has the smaller number, so it goes first and takes machine 1 at minute 5. Job 6 then finds both machines busy again and waits for machine 1 until minute 7. Swap the two, and the waits become different.

Let's also run day 2 of the second sample, one machine, jobs `(5, 3) (5, 2) (0, 4)`, numbered 1, 2 and 3. Sorted by `(minute, number)` they come as job 3, job 1, job 2.

```text
job 3  s=0 d=4   release: none         free {1}    take 1, start 0   busy {(4,1)}
job 1  s=5 d=3   release: (4,1)        free {1}    take 1, start 5   busy {(8,1)}
job 2  s=5 d=2   release: none (8 > 5) free {}     pop (8,1), start 8, wait 3
                                                                     busy {(10,1)}
```

Total wait 3, last end 10, machine 1 with 3 jobs: `3 10 1`, as expected. Job 1 and job 2 both arrive at minute 5, and the smaller number, job 1, goes first.

**Why is the release safe?** A machine leaves `busy` only when its free minute is `≤ s` for the current job. Every later job has a minute `≥ s`, so the machine is free for that job too, unless we hand it a new job, which pushes it back into `busy` with a new free minute. So the two heaps always hold exactly the free and the busy machines **as seen at the minute of the job we are serving**. Nothing is released too early, and nothing free is left hidden in `busy` when we look at `free`.

Let's list the details that still need care.

**Remaining problem #1: `≤` in the release.** A machine that frees at minute `s` is free for a job arriving at `s`. With `<`, the edge test `(0, 5) (5, 3)` on one machine would wait 0 minutes either way, but on several machines a strict release can pick the wrong machine: the free heap would miss a machine that is free, and the job would go to a bigger number.

**Remaining problem #2: the tie in the busy heap.** When two busy machines free in the same minute, the smaller number must win. A pair `(minute, number)` in a min-heap does this. In Java, the comparator must compare the minute with `Long.compare` and then the number; writing `(int) (a[0] - b[0])` can overflow for minutes near `10^11`.

**Remaining problem #3: overflow.** The total wait needs 64 bits. Our `long` tests put 50000 long jobs on one machine; their total wait is about `9 · 10^14`.

**Remaining problem #4: the busiest machine.** Scan the counts from machine 1 upwards and replace the best only on a **strictly** larger count. Then the smallest number wins a tie.

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Do we **sort** by `(s, index)` before serving? Yes.
- Does the release loop use **`≤ s`**? Yes: `busy[0][0] <= s`.
- Are there **two** heaps, one of numbers and one of `(minute, number)` pairs? Yes.
- Is the total wait and the last end **64-bit**? Yes: `long long` / `long`; JavaScript numbers are exact here because the totals stay below `2^53`.
- Is the busiest machine found with a **strict** `>`? Yes, so the smallest number wins a tie.
- Does every day start with **fresh** heaps and counts? Yes: they are made inside the function.
- In C and JavaScript we write the heaps by hand; the busy heap compares the minute first and the number second.

[[code-tabs]]

> **Note:** A small habit that helps: before writing a simulation, write the rule as questions, one per line ("smallest free number?", "which busy machine frees first?"). Each question that asks "which is the smallest, while things change?" is one heap. Writing it down by hand also helps you remember the pattern next time.

> **Note:** See how short the loop is: release, take, push back, count. The real work was to see that the rule asks **two different questions**, so it needs **two heaps**.

## Testing / Reflection

Let's watch the code on the first sample. Each job either finds a free machine (the smallest number) or waits for the machine that frees first.

[[visual:xerox-machines-dry-run]]

### What is the time complexity?

Sorting the jobs costs `O(n log n)`. Building the free heap of `1..m` costs `O(m)` (the numbers are already in heap order) or `O(m log m)` with pushes. Every job does one pop and one push, and every release is one pop and one push; there are at most `n` releases. Each heap operation is `O(log(n + m))`. The time complexity is `O((n + m) log(n + m))` per day, a few million steps for the largest file.

### What is the space complexity?

The heaps hold `m` machines in total, the counts take `m + 1` entries, and the sorted order takes `n`. So `O(n + m)`.

Compare the two methods on our biggest anti test, 70000 jobs and 50000 machines. The scan does `70000 · 50000 = 3.5 · 10^9` checks. The heaps do one sort of 70000 jobs, and then about four heap operations per job, each about 17 levels deep: a few million steps. That is the difference between minutes and a blink.

### Interesting observations

- The machines move between **two pools**, free and busy, and each pool is sorted by a **different key**. That is the core idea: when a rule says "the smallest X among the free ones, else the earliest Y among the busy ones", it is describing two heaps.
- The release step works only because the job minutes **never go down**. If jobs could come in any order, a released machine might be busy again for an earlier job, and we would need a different structure.
- Serving order and starting order are the same here. That is why one pass over the sorted jobs is enough, and no job can "jump" another.
- The brute force was useful for checking: it answers the same two questions by scanning, so any difference with the heaps on small random tests points to a bug in the heap code.
- Compare with the lesson's ticket counters: there, the counter that frees first always wins, even if several are free, because a customer does not care which counter it gets. Here the shop does care, so the free machines need their own order. A small change in the rule, one more heap in the code.
- In a real shop, nobody waits for a machine when another one is free. Our rules are the same; they just say **which** free machine.

### Common mistakes

- **One heap of `(free minute, number)`.** It picks the machine that freed earliest, not the smallest free number. Our `gap` tests and the second sample catch it.
- **Serving in input order.** The input is shuffled on purpose; our tests catch it at once.
- **Sorting only by minute with an unstable sort.** Jobs that arrive in the same minute must keep the order of their numbers. Sort by the pair `(s, j)`.
- **`int` for the total wait.** It passes `2147483647` in our `long` tests.
- **`<` instead of `≤` in the release.** A machine that frees at minute `s` is free for a job at `s`.
- **The busiest machine with `>=`.** That picks the largest number on a tie, not the smallest.
- **Scanning all machines for every job.** Correct, but our anti tests make it run out of time.
- **Releasing only one machine per job.** The release must be a `while` loop: in the last row of our hand run, two machines freed at minute 8, and both had to move to `free` before the job at minute 9 chose.

### Edge cases our tests check

One job and one machine, two jobs at the same minute on one machine, `10^5` machines with only two used, every job in the same minute, a machine that frees exactly at an arrival minute, machine 2 or machine 3 as the busiest, a tie in arrival minute decided by the job number, all machines free again with different free minutes, totals above `2^31`, up to `10^4` days in a file, and 70000 jobs on 50000 machines.

### Interview follow-ups

- "Print, for every job, the machine and the start minute." Store them in arrays indexed by the job number while you serve.
- "Jobs have priorities: the most urgent waiting job goes first when a machine frees." Then the waiting jobs need a heap too, and the simulation becomes an event loop over machine free minutes; see the preemptive scheduler problem in this chapter.
- "Can you do it without the free heap, with an ordered set?" Yes: in C++ a `set<int>` of free numbers gives the smallest with `*begin()` and removes it with `erase`. A heap is enough because we only ever need the smallest; a set is useful when you also need "the smallest free number at least `k`", for example when a job may only use machines from `k` upwards.
- "Machines have different speeds." A job of `d` pages takes `d / speed` minutes; the two heaps stay, only the end minute changes.
- "A student can cancel a job before it starts." Mark the job as cancelled in an array; when its turn comes in the sorted order, skip it. If cancelled jobs were already sitting in a heap, the lazy deletion of the lesson would do the same thing: leave them inside and skip them when they reach the top.
- "How many machines are needed so that nobody waits?" That is the lesson's meeting-rooms count: sort the jobs and count the largest number running at the same time, with one min-heap of end minutes.

**Reflection links a new idea to an old one: the lesson's counters used one heap of free times; when the rule also asks for the smallest free number, the free machines move into a second heap, and each heap answers its own question.**
