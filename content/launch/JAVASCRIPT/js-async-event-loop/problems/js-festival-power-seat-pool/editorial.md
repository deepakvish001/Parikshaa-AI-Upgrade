## Problem

**How do you run jobs of different sizes in order without using more units than you have?**

```text
Input        Output
3 3          start 1 0
2 ok 10 5    start 2 10
2 fail 3 7   start 3 10
1 ok 1 9     1 ok 5
             2 fail e7
             3 ok 9
             end 13
```

After job 1 starts, only one unit is free. Job 2 needs two, so it waits, and job 3 may not overtake it even though it would fit. When job 1 ends at time 10 all three units are free, and jobs 2 and 3 start together.

## Understand The Problem

- A start depends on the free units, not on how many jobs are running.
- Results follow the order of the jobs, whatever finishes first.

> **Note:** a failure and a throw free the units just like a success.

## Coming Up With The Solution

### Example 1: a broken stall

Take 4 units and jobs of sizes 3, 1 and 4. The first two start together and leave nothing free. The second ends first and frees 1, which is not enough for 4. The first ends and all 4 are free, so the third starts.

**Why this example?** freeing some units does not mean the next job can start.

### Brute force

Simulate by hand: keep a list of finish times, jump to the earliest one, give its units back and start what fits. That gives the times, but it needs the durations in advance, which a real program does not have.

### Optimal

Keep `free` and `next`. A function `pump` starts `jobs[next]` while its size fits. Starting a job takes the units, then calls `run()` inside `new Promise`, so that a throw becomes a rejection. `await` it in `try`, store the result at index `i`, give the units back, and either resolve the outer promise or call `pump` again. Each job is started once.

## Writing The Solution

Read the input, call `runStalls`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: returning the units only after success. One failure then shrinks the generator for good, and the queue may never move.

**Count capacity, not jobs, and give it back on every path.**
