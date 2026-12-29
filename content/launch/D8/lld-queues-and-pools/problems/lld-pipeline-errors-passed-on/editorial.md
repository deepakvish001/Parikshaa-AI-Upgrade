## Problem

**Send items through stages that work at the same time, bring every error to the caller, and leave no thread running.**

```text
Input        Output
2 1 2        5 !over10 10
add 1        left 0
limit 10     -
run 4 12 9   left 0
run
```

4 becomes 5 and 9 becomes 10. 12 becomes 13 and is spoilt, and its error stands in its place.

## Understand The Problem

- A `ValueError` belongs to one item. Any other exception belongs to the whole run.
- Of several breakdowns the earliest item counts, whichever thread was faster.
- `items` may be endless in practice, so the reader has to feel that the stages are busy.

> **Note:** A bounded queue slows the reader down by itself: when it is full, `put` sleeps.

## Coming Up With The Solution

### Example 1: a breakdown with a full pipeline

Two stages with room 1, and stage 2 breaks on item 3. By then item 4 waits in front of it, stage 1 holds 5 and the feeder holds 6. Stage 2 passes the breakdown on, sets the flag and throws 4 and 5 away. The feeder wakes, sees the flag and sends the end mark, and every thread leaves.

**Why this example?** Without the throwing away three threads would sleep for ever.

### Brute force

Take each item through all stages in one loop. Errors are easy there, but a slow stage makes all the others wait.

### Optimal

Errors take the same road as the values. A message is good, spoilt or broken, and an end mark closes the line. A stage works only on good messages and passes the others on. Because queues keep the order, the breakdown of the earliest item arrives first, without any comparing. Queues, flag and threads are made in `run`, so a breakdown leaves nothing behind.

```text
          Pipeline.run(items): everything below is new in each run

  items --> feeder --[q0]--> stage 1 --[q1]--> stage 2 --[q2]--> run
              ^                 |                 |          collects
              |                 +------ stop -----+          the pairs
              +--- stops reading when the flag is set

  in the queues:  (GOOD, value)  (SPOILT, error)  (BROKEN, error)  END
```

## Writing The Solution

Make one `Pipeline`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is about n times the slowest stage and the extra space is O(s · room) items on the way.

Common mistake: Storing the exception in a field and letting the stage end. The caller gets its error, and the feeder sleeps on a full queue until the program is killed.

**Whoever stops working on a queue must still empty it.**
