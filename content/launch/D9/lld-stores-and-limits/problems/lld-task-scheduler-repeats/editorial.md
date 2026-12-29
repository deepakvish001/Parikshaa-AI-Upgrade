## Problem

**Run jobs by time and priority, and let tasks wait for each other without ever getting stuck in a circle.**

```text
Input                 Output
9                     yes
add bake 5 10 0 ok    yes
add mix 1 0 0 ok      yes
add clean 3 0 20 ok   yes
after bake mix        no
after mix bake        clean mix
run 0                 bake
run 10                clean
run 20                0 20
runs clean
```

bake is more important than mix, but it is due later and waits for mix. The link back from mix to bake would close a circle and is refused.

## Understand The Problem

- A `Job` is a piece of work behind one method. The scheduler does not know what it does.
- A `Task` is the plan around a job: due time, repeat, priority and what it waits for.
- Going well is remembered once and for all, being due changes after every run.

> **Note:** Handing work over as an object with a `run` method is the command pattern.

## Coming Up With The Solution

### Example 1: three tasks in a row

c waits for b, and b waits for a. All are due, and c has the highest priority. Only a can run. After it b is free, after b it is c. One call returns a, b, c.

**Why this example?** With a list made at the start, only a would run.

### Brute force

Keep a map for each fact: due times, priorities, repeats, links. Each method then touches all of them, and cancelling a task means remembering every one.

### Optimal

The task answers `canRun`, compares itself and changes itself after a run. The scheduler keeps the tasks by name and repeats one step: choose the best, run it, look again. For a new link it walks from `other` along everything that one waits for; if it meets `name`, it refuses.

```text
  Scheduler                                Task
  add, runAfter    ------------------->    priority, due, every, order
  cancel, runDue     0..*, by name         wentWell, canRun(now)
      ^                                     |  |        ^    |
      |                                     |  |        |    | waits
      |                                     |  |        +----+ for 0..*
      |                                     |  |
      | add, while it runs                  |  +--> «interface» Job
      +------------ the program's jobs ----------->     run(now)
                                      implement
```

## Writing The Solution

Make one `Scheduler`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(t) for each run, besides the links and the extra space is O(t²).

Common mistake: Sorting the due tasks once and then running through the list. It works until one run frees another task or a job adds one.

**When a step can change the world, look at the world again before the next step.**
