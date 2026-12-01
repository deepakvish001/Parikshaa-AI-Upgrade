## Problem

**Each job keeps the mess stove burning during `[l, r)`. For every register, print the total minutes the stove burned and the number of burns (stretches with the flame on without a break). A job that starts exactly when another ends continues the same burn.**

```text
Input        Output
2            55 3
5            8 2
30 50
0 20
20 25
40 45
60 70
3
5 10
1 3
3 4
```

In the first register the stove burns during `[0, 25)` (the jobs `0 20` and `20 25` touch), during `[30, 50)` (the job `40 45` sits inside `30 50`) and during `[60, 70)`. That is `25 + 20 + 10 = 55` minutes in 3 burns. In the second register the burns are `[1, 4)` and `[5, 10)`: `3 + 5 = 8` minutes in 2 burns.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For any interval problem, the first question is always the same: "are the ends included?" Here the statement answers it: the stove burns during minute `l` but not during minute `r`.

Let's break the statement into its **key parts**:

- A job is a pair `l r`, and the stove burns during **`[l, r)`**: minute `l` is in, minute `r` is out.
- So the **length** of one job is simply `r - l`.
- Two jobs can **overlap**. A minute where two cooks use the stove is still **one** minute of burning.
- Two jobs can **touch**: one ends at 20, the next starts at 20. The flame never goes off, so this is **one burn**.
- The jobs come in **any order**, and the same job can appear **twice**.
- We print **two numbers** per register: total minutes, then the number of burns.

Before any logic, let's write the shape of the function we will fill in:

```python
def stove_report(jobs):
    # jobs: a list of (l, r) pairs, in any order
    # return: (total minutes burning, number of burns)
    ...
```

We don't know the inside yet. But we know it takes one register and gives back two numbers.

### Questions about the input

- Can a register be empty? **No**, `n ≥ 1`.
- Is `l < r` always? **Yes**, every job lasts at least 1 minute.
- Are the jobs sorted? **No.**
- Can two jobs be the same? **Yes.**
- How big are the numbers? **Up to `10^9`.**
- How many jobs? **Up to `3 · 10^4` in all registers together.**

### Questions about the output

- Can the number of burns be 0? **No**, there is at least one job.
- How big can the total be? **At most `10^9`**: the burning minutes all lie inside `[0, 10^9)`. It fits in a 32-bit `int`, but there is no harm in a 64-bit one.
- Does the order of the two numbers matter? **Yes**: minutes first, then burns.

> **Note:** The questions are short but each one matters. If the answer to "do touching jobs join?" were **no**, the code would change in exactly one character. Always find that character before you write the loop.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
1 job:   0 1          ->  1 1
```

**Why this example?** It is the smallest register. One job is one burn, and its length is `r - l`.

```text
3 jobs:  5 10 | 1 3 | 3 4   ->  8 2
```

**Why this example?** The jobs are not sorted, and two of them touch at minute 3. It checks the "touching jobs join" rule: `[1, 3)` and `[3, 4)` make one burn `[1, 4)`.

```text
4 jobs:  10 20 | 12 15 | 11 19 | 10 20   ->  10 1
```

**Why this example?** Every job sits inside `[10, 20)`, and one job is written twice. If we added up the lengths we would get `10 + 3 + 8 + 10 = 31`, but the stove burned only 10 minutes.

We will use the first sample for the hand run: it has a touching pair, a job inside another job, and real gaps, all in one small register.

Some observations:

- A burn is exactly a **block** you get when you merge jobs that overlap or touch.
- The total minutes are the **sum of the block lengths**. Inside a block every minute burns, and outside every block no minute burns.
- The number of burns is the **number of blocks**.
- So the whole problem is "merge the intervals", with two small counters on top.

### Brute force

Let's start from index 0 and think the slow way. Every `l` and every `r` is a moment when something changes. Between two neighbouring moments nothing changes: the stove is either burning the whole time or off the whole time.

So we cut the time line at every `l` and `r`. For the first register the cut points are `0, 20, 25, 30, 40, 45, 50, 60, 70`. Now we check each small piece:

```text
piece      some job covers it?   minutes
[0, 20)    yes (0 20)            20
[20, 25)   yes (20 25)           5
[25, 30)   no                    -
[30, 40)   yes (30 50)           10
[40, 45)   yes (30 50, 40 45)    5
[45, 50)   yes (30 50)           5
[50, 60)   no                    -
[60, 70)   yes (60 70)           10
```

The burning pieces add up to `20 + 5 + 10 + 5 + 5 + 10 = 55`. A new burn starts at each burning piece whose left neighbour is off (or does not exist): `[0, 20)`, `[30, 40)` and `[60, 70)`. That is 3 burns.

```python
cuts = sorted(set(all l and all r))
for a, b in neighbouring pairs of cuts:
    on = any(l <= a and b <= r for l, r in jobs)
    if on: total += b - a; if the piece before was off: burns += 1
```

It is correct, and it is a good checker for small tests. But there are up to `2n` cut points and for each piece we look at all `n` jobs. That is `O(n^2)`: about `2 · 3 · 10^4 · 3 · 10^4 ≈ 1.8 · 10^9` checks in the worst case. Too slow, and it does far more work than needed.

What are the faster boxes we could aim for?

- `O(n log n)`: **sorting**. After sorting by start, jobs that can join sit next to each other.
- `O(n)` after the sort: **one pass** with a few variables.

Sorting is the natural first move for intervals. Let's see what it gives us. Notice also what the brute force taught us: the answer only changes at the ends of jobs, so the information we need is in the order of the ends, not in every single minute.

### Optimal

Sort the jobs by `l`. For the first register:

```text
0 20 | 20 25 | 30 50 | 40 45 | 60 70
```

Now walk from left to right and keep **the current burn** as two numbers, `start` and `end`. For each next job `(l, r)` there are only two cases:

1. `l <= end`: the job starts before the current burn is over, or exactly when it ends. The flame never goes off, so the job **joins** the burn. The burn now lasts until `max(end, r)`.
2. `l > end`: there is a real gap. The current burn is finished: add `end - start` to the total. Then the job starts a **new burn**: `start = l`, `end = r`, `burns += 1`.

At the very end, the last burn is still open, so we add its `end - start` too.

Let's run it by hand from index 0:

```text
job        test             action                      start end  total burns
0 20       first job        open the burn               0     20   0     1
20 25      20 <= 20         join, end = max(20, 25)     0     25   0     1
30 50      30 > 25          close: total += 25 - 0      30    50   25    2
40 45      40 <= 50         join, end = max(50, 45)     30    50   25    2
60 70      60 > 50          close: total += 50 - 30     60    70   45    3
end                         close: total += 70 - 60                55    3
```

The answer is `55 3`, the same as the expected output.

Let's also run the second register by hand, because it is the one that checks the touching rule. Sorted, it is `1 3 | 3 4 | 5 10`:

```text
job        test             action                      start end  total burns
1 3        first job        open the burn               1     3    0     1
3 4        3 <= 3           join, end = max(3, 4)       1     4    0     1
5 10       5 > 4            close: total += 4 - 1       5     10   3     2
end                         close: total += 10 - 5                 8     2
```

The answer is `8 2`. Look at the second row: the test is `3 <= 3`, an equality. This is the one row where `<` and `<=` give different answers. With `<`, the job `3 4` would open a second burn and the output would be `8 3`. The minutes stay 8 either way, which is exactly why a wrong sign can hide: half of the answer still looks right.

Why is the pass correct, and not only fast? Let's say it in two parts.

- **Every burn is found whole.** Inside the loop, `[start, end)` is always one stretch with the flame on: each job we join starts at or before `end`, so it leaves no hole. And `end` is the largest end seen in this burn, so no minute of a joined job is lost.
- **Two burns are never glued wrongly.** We close a burn only when `l > end`. At that moment every job not yet seen starts at `l` or later, so nothing can cover the minutes from `end` to `l`. The gap is real, and the flame really goes off.

So the blocks we close are exactly the burns, and their lengths add up to exactly the burning minutes.

Why is the sort enough? After sorting, the starts only grow. If the job at position `i` does not reach the current burn (`l > end`), no later job can reach back into it either, because each later job starts even further right. So the moment we see a gap, the current burn is final.

```python
def stove_report(jobs):
    jobs.sort()
    start, end = jobs[0]
    total = 0
    burns = 1
    for l, r in jobs[1:]:
        if l <= end:
            end = max(end, r)
        else:
            total += end - start
            start, end = l, r
            burns += 1
    total += end - start
    return total, burns
```

> **Note:** The sign in `l <= end` is the whole "touching" rule of this problem. A job from 20 to 25 after a burn that ends at 20 keeps the flame on. With `l < end` the code would turn the stove off and light it again at the same moment, and count a burn that never happened.

Now let's look at some wrong turns, because each one is a mistake learners really make.

**Wrong turn 1: `end = r` instead of `end = max(end, r)`.** It feels natural: "the new job extends the burn to its end". Try it on the first register. At `40 45` the burn is `[30, 50)`, and `end = r` makes it `[30, 45)`. Then `60 70` closes the burn with `45 - 30 = 15` minutes instead of 20, and the total becomes 50. The job `40 45` lies **inside** `30 50`; its end is smaller. **Lesson: when you join, the new end is the larger of the two ends, never just the new one.**

**Wrong turn 2: add up `r - l` for every job.** It is quick and it looks right on registers where no two jobs overlap. On the third example it gives 31 instead of 10. **Lesson: a total over a union must count each minute once; merge first, then measure.**

**Wrong turn 3: forget the last burn.** The loop adds a burn's minutes only when the next job closes it. The last burn is never closed inside the loop, so a program without the final `total += end - start` misses it. For a register with one job it prints `0 1`. **Lesson: when a loop closes things "when the next one comes", the last one always needs one extra line after the loop.**

**Wrong turn 4: sort only by `l`, then think ties need care.** Two jobs with the same `l` can come in any order: both pass the test `l <= end` with the current burn, and `max` keeps the bigger end. So any order of equal starts works. A sort by `(l, r)` is fine, and so is a sort by `l` alone.

**Wrong turn 5: sort by `r` instead of `l`.** Some interval problems sort by end (you will meet them later in this chapter), so it is tempting to do the same here. Take the jobs `0 10`, `5 6` and `9 20`. Sorted by end they are `5 6 | 0 10 | 9 20`. The pass opens the burn `[5, 6)`, then sees `0 10`: the test `0 <= 6` joins it and the burn becomes `[5, 10)`. But the burn really starts at 0, and the start is never fixed, so the code reports 15 minutes instead of 20. **Lesson: merging needs the starts in order, because the start of a burn is fixed by the first job we see.**

Let's recap what we found:

1. Burns are the merged blocks of the jobs, with touching jobs joined.
2. Sort by start; then one pass with `start`, `end`, `total` and `burns`.
3. `l <= end` joins, `max(end, r)` extends, and the last burn is closed after the loop.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we sort before the loop? **Yes**, by start.
- Is the join test `l <= end`, so touching jobs join? **Yes.**
- Do we extend with `max(end, r)`? **Yes.**
- Do we add the last burn's minutes after the loop? **Yes.**
- Does `burns` start at 1, for the first job? **Yes.**
- Does the reading code read `n` pairs for each register? **Yes.**

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample. Each frame is one job after the first: it either joins the current burn or starts a new one.

[[visual:stove-dry-run]]

### What is the time complexity?

The sort costs `O(n log n)` and the pass costs `O(n)`. So the time complexity is `O(n log n)` per register, and `O(N log N)` over the whole input, where `N ≤ 3 · 10^4` is the total number of jobs.

### What is the space complexity?

Only a few variables besides the list itself, so `O(1)` extra space (the sort may use `O(log n)` or `O(n)` inside, depending on the language).

### Interesting observations

- The sort turned a question about **sets of minutes** into a question about **neighbours** in a list. That is the main idea of almost every interval problem.
- The brute force and the fast code answer the same question in two ways: the brute asks "is this piece of time covered?", the fast code asks "does this job reach the current burn?".
- The total minutes do not care whether touching jobs join (the minutes are the same either way). Only the number of burns does. A problem that asks two numbers can test two different rules.
- If the register were already sorted by start, the whole thing would be one pass, `O(n)`.
- The cut points of the brute force are worth remembering: whenever a question is about "time covered by something", only the moments where something starts or ends can change the answer.

### Common mistakes

- `l < end` instead of `l <= end`: touching jobs count as two burns.
- `end = r` instead of `end = max(end, r)`: a short job inside a long one cuts the burn short.
- Adding `r - l` for every job: overlapping minutes are counted twice.
- Forgetting to close the last burn after the loop.
- Reading the jobs into an `int` array is fine here (values up to `10^9`), but a habit of `long long` for sums of lengths saves you in harder problems.

### Edge cases our tests check

A single job; two touching jobs; two jobs with a gap of exactly 1 minute; jobs nested inside other jobs (written in any order); the same job many times; jobs that span the whole range `[0, 10^9)`; registers where every job is its own burn; long touching chains; and `3 · 10^4` jobs in total.

> **Note:** A small habit from the science of learning: after you solve this, close the code and write the pass again from memory tomorrow, with the four checks (sort, `<=`, `max`, last burn). Recalling it once, a day later, keeps it much longer than reading it twice today.

### Interview follow-ups

- "Print the burns themselves, not only how many." Store each closed `(start, end)` in a list instead of only counting it.
- "What if touching jobs should count as two burns, because the cook turns the knob off and on?" Change `<=` to `<`. Nothing else changes.
- "The cooks send jobs one by one, and after each job you must say the total so far." Then a sorted list is not enough; you need an ordered map of blocks, the booking calendar idea from the lesson.
- Related problems in this chapter: `badminton-both-free-slots` (two clean lists, find the common time), `teachers-common-free-gaps` (the gaps between the blocks are the answer) and `tv-room-k-viewers-minutes` (minutes covered by at least `k` jobs, not just one).

**Reflection links a new idea to an old one: merging intervals is the same "keep the current group, close it when a gap comes" pass you used for runs in an array; sorting by start is what makes the runs appear.**
