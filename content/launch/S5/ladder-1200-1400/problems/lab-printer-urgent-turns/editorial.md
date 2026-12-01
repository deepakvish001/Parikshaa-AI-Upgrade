## Problem

**`n` jobs wait in a line; job `i` has urgency `u[i]`. The front job is printed if no waiting job has a strictly higher urgency; otherwise it goes to the back. For every job, print the turn (1, 2, ...) at which it is printed. Up to `10^5` jobs.**

```text
Input           Output
6               3 6 1 4 5 2
2 1 3 2 1 3
```

Jobs `0` and `1` go to the back, because job `2` has urgency 3. Job `2` is printed at turn 1. Then jobs `3` and `4` go back, and job `5` (urgency 3) is printed at turn 2. Now the most urgent jobs left have urgency 2, and the line is `0 1 3 4`: job `0` is printed (turn 3), job `1` goes back, job `3` is printed (turn 4). Last, job `4` and then job `1`: turns 5 and 6.

## Understand The Problem

Let's not jump to code. This is a ladder problem, so first we find out what kind of problem it is. The story is a **queue** with a rotation rule, so the first idea is to simulate it. The question is whether the simulation is fast enough, and if not, what the rotation really does. In this problem the rotation is a trap: it looks like the main event, but it never changes anything important.

> **Note:** In an interview, for any "the front goes to the back unless ..." question, ask first: "is the comparison strict?", "does moving to the back count as a step?" and "do equal items keep their order?". Here: strictly higher, no, and equal jobs are printed in the order they meet the front. These three answers decide the whole method.

Let's break the statement into its **key parts**:

- The line is a **queue**: take from the front, put at the back.
- The front job is **printed** only if **no waiting job** has a **strictly higher** urgency. An equal urgency does not stop it.
- A job that is not printed goes to the **back**, and that move is **not a turn**.
- We print, for **every job**, its print turn, in the order of the input.

Before any logic, let's write the shape of the function we will fill in:

```python
def print_turns(u):
    # u[i]: urgency of the job at place i (place 0 is the front)
    # return turn, where turn[i] is the turn (from 1) at which job i is printed
    ...
```

We do not know what goes inside yet. But we know the input, the output and the size.

### Questions about the input

- How many jobs? **1 to `10^5`.**
- How big is an urgency? **1 to `10^6`.**
- Can urgencies repeat? **Yes**, and ties are where this problem is decided.
- Is the line sorted? **No.**

### Questions about the method

- May we simulate the line? **It is correct, but slow.** If the urgencies grow along the line, every print may need almost a full round of moves: about `n^2 / 2 = 5 · 10^9` moves.
- What does a move to the back change? **Nothing in the circle order.** If we write the jobs around a circle, taking the front and putting it at the back is just turning the circle by one place. The jobs keep their circle order forever; only the **starting point** moves, and printed jobs disappear.
- So what decides the next print? **The highest urgency still waiting**, and **where the front is** on the circle.

### Questions about the output

- How many numbers do we print? **`n`**, one turn per job, in input order.
- Which turns appear? **Each number from 1 to `n` exactly once**, because every job is printed once.

### Which tool and why

The clue was "a queue that keeps rotating, with `n` up to `10^5`". A simulation is a queue tool, but the cost is in the rotations, not in the prints. The insight is that rotations preserve the **circle order**, so the whole process can be described by **sorting**: the jobs of the highest urgency are printed first, in circle order starting just after the last printed job; then the next urgency, and so on. The tool is **queue reasoning plus sorting by urgency with a moving pointer**. No heap is needed, because the urgencies never change: one sort gives the order of the levels once.

## Coming Up With The Solution

Let's look at a few small examples first. Each one is chosen to break a wrong idea.

```text
urgencies 5 5 1 5 9                  ->  2 3 5 4 1
```

**Why this example?** It is the second sample. Job `4` (urgency 9) is printed first, at turn 1. At that moment the front is just after job `4`, which is the end of the line, so the circle wraps: the next front is job `0`. The urgency-5 jobs are printed in the order `0, 1, 3`: turns 2, 3, 4. Job `2` comes last: turn 5. A solution that always prints each level from the **start of the original line** gets the same answer here by luck, because the pointer wrapped to the start. The next example breaks it.

```text
urgencies 1 3 2 2                    ->  4 1 2 3
```

**Why this example?** Job `1` is printed first. The front is now just after job `1`, at job `2`. The urgency-2 jobs are `2` and `3`, and both come after the front, so they print at turns 2 and 3; job `0` waits until last. The circle start is what makes job `0` wait. Now change it to `2 3 1 2`: after job `1` prints, the front is job `2` (urgency 1), which goes back; job `3` prints at turn 2, and then job `0` at turn 3. A solution that prints each level from the start of the line prints job `0` before job `3`.

```text
urgencies 4 4 4                      ->  1 2 3
```

**Why this example?** Equal urgencies never push each other back, because the rule says **strictly** higher. They print in line order. A solution that moves the front job back when another job has an **equal or higher** urgency loops forever here.

```text
urgencies 1 2 3 ... 100000           ->  100000 99999 ... 1
```

**Why this example?** The urgencies grow along the line. Every print needs the whole rest of the line to rotate first, so a simulation makes about `5 · 10^9` moves. The answer is easy by hand: the last job prints first, then the one before it, and so on.

Let's write down what we notice:

- A move to the back is a turn of the circle. **The circle order of the waiting jobs never changes.** Only the position of the front moves, and printed jobs leave.
- After a job is printed, the new front is the **next waiting job after it** in circle order.
- Let `M` be the highest urgency still waiting. Every job in front of the first `M`-job has a smaller urgency, so it goes to the back. So the next print is **the first `M`-job after the last printed job** in circle order.
- After that print, `M` is still the highest (if more `M`-jobs wait), so the same rule repeats: the `M`-jobs are printed **one after another, in circle order, starting just after the last printed job**.
- When the last `M`-job is printed, the next level starts from just after **that** job.

### Brute force

The first correct idea simulates the line, exactly as Joshi sir does it.

```python
from collections import deque

def print_turns(u):
    q = deque(range(len(u)))
    turn = [0] * len(u)
    t = 0
    while q:
        j = q.popleft()
        if any(u[x] > u[j] for x in q):    # someone more urgent is waiting
            q.append(j)
        else:
            t += 1
            turn[j] = t
    return turn
```

It is clearly correct. But the check `any(...)` is `O(n)`, and the number of moves can be about `n^2 / 2`. Even if we make the check `O(1)` with a count of every urgency (so we always know the highest urgency waiting), the moves alone are about `5 · 10^9` when the urgencies grow along the line. That is our **wrong turn**: we sped up the check, but the real cost was the rotations, and rotations do nothing useful. The lesson: before optimising a step of a simulation, ask whether the step changes anything that matters.

### Optimal

Group the jobs by urgency. Inside a group, keep the positions sorted, so they are in circle order from place 0. Keep `last`, the position of the last printed job (start with `−1`, meaning "the front is at place 0").

```text
t = 0, last = -1
for each urgency level, from the highest to the lowest:
    idx = the positions with this urgency, sorted
    k = the first index in idx with idx[k] > last      # the first job after the last printed one
    for j in idx[k:] + idx[:k]:                        # circle order, starting there
        t += 1
        turn[j] = t
    last = the last job printed in this level          # idx[k - 1], or idx[-1] when k == 0
return turn
```

Why does `idx[k:] + idx[:k]` give the right order? The waiting jobs of this level, in circle order starting just after `last`, are: first the positions bigger than `last` (in increasing order), then, after the circle wraps past the end of the line, the positions smaller than `last` (in increasing order again). The jobs of higher levels are already printed, and jobs of lower levels only rotate, so they never change this order.

Why is the last printed job `idx[k − 1]` when `k > 0`? The printing order ends with `idx[:k]`, and its last element is `idx[k − 1]`. When `k == 0`, the order is just `idx`, and the last element is `idx[−1]`. This pointer is the whole state carried from one level to the next.

Let's run the first sample by hand, from index 0. Urgencies `2 1 3 2 1 3`, positions `0` to `5`.

| level | positions | last before | k | print order | turns | last after |
|---|---|---|---|---|---|---|
| 3 | 2 5 | −1 | 0 | 2, 5 | 1, 2 | 5 |
| 2 | 0 3 | 5 | 2 | 0, 3 | 3, 4 | 3 |
| 1 | 1 4 | 3 | 1 | 4, 1 | 5, 6 | 1 |

Look at level 2: no position is bigger than `last = 5`, so `k = 2` (the whole list), and the order wraps to the start: `0, 3`. Look at level 1: position 4 is the first after `last = 3`, so job 4 prints before job 1, even though job 1 is earlier in the input. By job: job 0 at turn 3, job 1 at 6, job 2 at 1, job 3 at 4, job 4 at 5, job 5 at 2. The output is `3 6 1 4 5 2`.

### Why the circle order never changes: a closer look

Write the line `0 1 2 3 4 5` around a circle, with an arrow at the front. Taking job `0` from the front and putting it at the back gives `1 2 3 4 5 0`: on the circle, nothing moved except the arrow, which now points at `1`. Printing a job removes it from the circle and moves the arrow to the next job. So at any moment, the line is "the waiting jobs, in circle order, starting at the arrow", and the arrow is always just after the last printed job. Everything in the method follows from this one picture, and it is worth drawing it on paper the first time you meet such a queue.

### A second wrong turn: a heap of jobs

A heap ordered by `(urgency high first, position)` gives the jobs of each level in **position** order, from place 0. It gets the levels right but the order inside a level wrong, exactly like the "start from the front of the original line" bug. The fix is not a better heap, it is the pointer: inside a level, start from the first position after `last`.

### A third wrong turn: remember the first printed job of a level

After a level is printed, some solutions set `last` to the **first** job printed in that level instead of the last one. That is a natural slip, because the first job is the one we found with the search. But the front of the line after the level is just after the **last** printed job, and the next level must start there. The first sample already shows it: after level 3 the right `last` is job 5, so level 2 prints job 0 and then job 3. With `last` set to job 2, the first printed job of level 3, level 2 would start at job 3 and print `3, 0` instead.

### The line, step by step, for the first sample

Let's check the circle picture against the real line. Each row shows the line after one step of the simulation, front on the left.

```text
line              front job   action
0 1 2 3 4 5       0 (u=2)     3 is waiting: to the back
1 2 3 4 5 0       1 (u=1)     to the back
2 3 4 5 0 1       2 (u=3)     printed, turn 1
3 4 5 0 1         3 (u=2)     to the back
4 5 0 1 3         4 (u=1)     to the back
5 0 1 3 4         5 (u=3)     printed, turn 2
0 1 3 4           0 (u=2)     printed, turn 3
1 3 4             1 (u=1)     to the back
3 4 1             3 (u=2)     printed, turn 4
4 1               4 (u=1)     printed, turn 5
1                 1 (u=1)     printed, turn 6
```

Read any row as a circle: it is always `0 1 2 3 4 5` with some jobs removed, starting somewhere. After job 2 is printed, the line starts at job 3; after job 5, it starts at job 0 (the wrap); after job 3, it starts at job 4. That starting point is exactly `last + 1`, the pointer of the method.

### How many moves does the simulation make?

Take the line `1 2 3 ... n`. The most urgent job, `n − 1` (urgency `n`), is at the back, so all `n − 1` jobs in front of it move back once before it prints. Then the line is `0 1 ... n − 2`, and again the most urgent is at the back: `n − 2` moves. In total `(n − 1) + (n − 2) + ... + 1`, about `n^2 / 2`. For `n = 10^5` that is `5 · 10^9` moves, each one a pop and a push on a deque. No check can make this fast, because the moves themselves are the cost. Our method does the same line with one sort and `n` steps: every job is a level of its own, each block holds a single job, and the turns come out as `n, n − 1, ..., 1`.

## Writing The Solution

The plan in code:

1. Read the urgencies.
2. Sort the positions by `(urgency descending, position ascending)`. Then each level is a block of consecutive entries, and inside a block the positions are increasing.
3. For each block: find `k`, the first position bigger than `last` (binary search, or a simple walk, since the total over all blocks is `n`).
4. Give turns in the order `block[k:]`, then `block[:k]`. Set `last` to the last position given a turn.
5. Print the turns in input order, on one line.

A few details matter in every language:

- **Sorting with ties**: urgency high first, and on equal urgency the smaller position first. In C++ and C this is a comparator; Java packs both into one `long` key and sorts primitive longs, which is fast; Python groups the positions in a dictionary while scanning in order, so each group is already sorted.
- **`last` starts at `−1`**, which is smaller than every position, so the first level starts at its smallest position.
- **The wrap**: `(k + r) % m` walks a block of size `m` in circle order starting at `k`, without building new lists.
- The answers are at most `10^5`: an int is enough.

### The cost of the walk for `k`

In C, Java and JavaScript the references find `k` with a plain walk from the start of the block. That walk costs at most the size of the block, and the blocks together have `n` entries, so all the walks together cost `O(n)`. Binary search would cost `O(log m)` per block instead; both are fine. What matters is that we never walk the whole line once per level, which could be `n` levels times `n` jobs.

[[code-tabs]]

## Testing / Reflection

[[visual:printer-dry-run]]

Let's check the answers we expect for a few small cases before trusting the code. These are **sanity checks**: quick cases where we know the answer without any method.

- One job: `1`.
- All urgencies equal: `1 2 3 ... n`, the line order.
- Urgencies strictly decreasing: also `1 2 3 ... n`, because the front is always the most urgent.
- Urgencies strictly increasing: `n n−1 ... 1`, because the last job prints first, then the one before it, and so on.

### A second hand run: the second sample

Urgencies `5 5 1 5 9`.

| level | positions | last before | k | print order | turns | last after |
|---|---|---|---|---|---|---|
| 9 | 4 | −1 | 0 | 4 | 1 | 4 |
| 5 | 0 1 3 | 4 | 3 | 0, 1, 3 | 2, 3, 4 | 3 |
| 1 | 2 | 3 | 1 | 2 | 5 | 2 |

At level 5, no position is after `last = 4`, so `k = 3` and the order wraps to the start. At level 1, the only job is `2`; `k = 1` means "after the end", so the order wraps and job 2 is printed. The output is `2 3 5 4 1`.

### Testing the code yourself

1. Run the two samples.
2. Write the simulation brute force and compare it with your method on a few hundred random lines of up to 12 jobs with urgencies from 1 to 5, so that ties are common.
3. Try the four sanity lines above: equal, decreasing, increasing, and one job.
4. Make one large test with `10^5` jobs whose urgencies grow along the line. The simulation runs for many seconds; your method finishes at once.

### How fast is fast enough?

| Method | Work for `n = 10^5` | Time |
|---|---|---|
| simulation with an `O(n)` check | up to about `10^15` | never |
| simulation with an `O(1)` check | about `5 · 10^9` moves | seconds |
| sort and a pointer | one sort, `n` steps | a few ms |

### Reading the clue in a contest

A contest version may talk about patients in a clinic, songs in a playlist or files in a print spooler. The signs stay the same: a **queue**, an item that goes **to the back** when some condition holds, and a question about **when** each item leaves. When you see them, draw the circle and ask what the rotation keeps. If the condition depends only on values that never change (here the urgencies), the order of leaving is fixed by sorting, and a pointer replaces the simulation. If values change while waiting (for example, waiting jobs become more urgent), the circle trick alone is not enough, and a heap or a tree may be needed.

### Turns per job, not jobs per turn

The output lists, for job `0`, job `1`, and so on, the turn at which it is printed. It is easy to print the other list by mistake: which job is printed at turn 1, at turn 2, and so on. For the first sample that other list is `2 5 0 3 4 1`, while the right output is `3 6 1 4 5 2`. The two lists are inverse permutations of each other. The method naturally produces the jobs in printing order; writing `turn[j] = t` inside the loop turns it into the asked list.

### Time and space

The time complexity is **`O(n log n)`** for the sort, plus `O(n)` for giving the turns. The extra space is **`O(n)`** for the order and the answers.

The simulation is `O(n^2)` moves in the worst case, even with a fast check.

### Observations

- **Rotation is not change.** Moving the front to the back keeps the circle order; only the starting point moves. Many queue problems hide this.
- **Process by level.** When a rule always serves the highest value first, sort the values once and handle each level as a block.
- **Carry one pointer between levels.** The position of the last printed job is the only state that links one level to the next.
- **Strict versus not strict decides the ties.** Here equal jobs never push each other back, so a level is printed in one pass around the circle.
- **Check a simulation against its own cost.** A simulation is a fine first answer and a perfect brute force, but count its steps on the worst input before you trust it. When the count is in the billions, look for the invariant that lets you skip the boring steps.

### Common mistakes

- **Starting every level from place 0** instead of just after the last printed job.
- **Setting `last` to the first job of a level** instead of the last one.
- **Using "equal or higher" to move a job back**: equal jobs then push each other back forever.
- **Printing the order of jobs** (which job at turn 1, 2, ...) instead of the turn of each job. The output is indexed by job.
- **Simulating the line.** Correct, but about `5 · 10^9` moves on our anti tests.

### Edge cases tested

- One job; all urgencies equal; strictly increasing and strictly decreasing lines.
- Only a few different urgencies, so every level is a big block with a wrap.
- High and low urgencies alternating.
- `10^5` jobs with growing urgencies, where the simulation needs about `5 · 10^9` moves.

### Interview follow-ups

- **"Only tell me the turn of job `m`."** Run the same method, and stop when job `m` gets its turn; or count, level by level, how many jobs print before it.
- **"New jobs join at the back while the printer works."** Then the circle changes and the levels are no longer fixed. A balanced tree of waiting jobs, keyed by urgency and by a counter of when they joined the circle, can answer "the first job of the top level after the front" in `O(log n)`.
- **"Moving a job to the back takes one second, and printing takes `p[j]` seconds; when does each job finish?"** Now the rotations matter. Between two prints, the number of moves is the number of waiting jobs between the front and the next printed job, which a Fenwick tree over positions can count in `O(log n)`.
- **"Two printers serve the same line."** Then two jobs leave per round, and the circle picture still holds, but the two printers race for the same top level; a good answer first defines who takes the front when both are free.
- **"What if the comparison were 'equal or higher'?"** Then a level with two or more jobs never prints. A good answer points out that the rule must be strict, or must break ties by position, for the process to end.

**Reflection: when a queue keeps rotating, look at what the rotation preserves; here the circle order never changes, so sorting by urgency and walking each level from the last printed job replaces billions of moves.**
