## Problem

**Lend reports to workers, take them back when time is up, and let only the present holder finish a report.**

```text
Input        Output
11           t1 r1
10           t2 r2
add 0 r1     t3 nothing
add 1 r2     t4 r1
take 2 t1    t2 yes
crash 5 t1   t4 no
take 6 t2    t5 r1
take 11 t3
take 12 t4
ack 14 t2
ack 22 t4
take 22 t5
```

`t1` takes `r1` at 2 and its worker dies. Nobody reports that, but at 12 the lease ends and `t4` gets `r1`. At 22 the lease of `t4` ends too, so its `ack` at 22 is refused.

## Understand The Problem

- A crash is never seen by the queue. It is only a silence, and the lease puts a limit on the silence.
- A slow worker looks exactly like a dead one, so it can come back after its report has a new holder.
- A report can therefore be worked on twice; the queue promises at least once, not exactly once.

> **Note:** No timer is needed. Whether a lease is over is decided by comparing two numbers when somebody calls.

## Coming Up With The Solution

### Example 1: a slow worker comes back

Take `lease` 6. `x` is lent at 0 as take number 1. At 6 it is free and is lent as take number 2. At 8 the first worker sends its `ack`. The report's latest take is 2, the receipt says 1: refused. At 9 the second worker sends receipt 2, and `x` is removed.

**Why this example?** Without the number both workers would say the same thing, "`x` is finished", and the queue could not tell them apart.

### Brute force

Keep a log and rebuild the state of every report at each call. With 2000 lines each call reads up to 2000 entries, and the log never gets shorter.

### Optimal

Keep the reports in the order they were added. For each, keep the time from which it is free and the number of its latest take. `take` walks to the first free one. `ack` and `extend` share one test: is this the latest take, and is its lease still running? A finished report leaves the list, so the state stays as small as the queue.

## Writing The Solution

Make one `LeaseQueue`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(reports in the queue) for take, O(1) to judge a receipt and the extra space is O(reports in the queue).

Common mistake: Letting an `ack` name only the report. Then a late worker removes a report while another holds it, and if that second worker crashes, the report is lost and nobody will ever make it.

**A lease turns a crash into a short wait, and the receipt keeps yesterday's holder from deciding about today.**
