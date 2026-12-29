**Repair `BoundedQueue` and `NoRepeatQueue`, and write `QueueCheck`**, one check that finds any print queue that lies.

The interface `JobQueue` is given, with this promise:

- `offer(job)`: true means that the job is in the queue and **will come out**. False means that it was not taken and nothing changed. A queue is free to say false.
- `take()`: removes the job that waits longest and returns it, or returns the empty text `""` when nothing waits.
- `size()`: how many jobs wait.

`PlainQueue`, which takes every job, is given and right. Your classes:

- `BoundedQueue(limit)` takes a job only while fewer than `limit` jobs wait.
- `NoRepeatQueue()` takes a job only when no job of the same name waits. After that one was taken out, the name is welcome again.
- `QueueCheck()` has `firstBroken(queue, jobs)`. It gets an empty queue and works in three steps. At the first thing that is wrong it stops and returns the word:
  1. Offer the jobs in order. After each one, `size()` must be the number of jobs accepted so far, else `size`.
  2. Take as many times as jobs were accepted. The accepted jobs must come out in their order, else `order`.
  3. Take once more: this must return `""`, and then `size()` must be `0`, else `empty`.

  If all is well it returns `ok`.

Your part holds the old code. Its two queues drop a job in silence and still return true. The program also hands queues of its own to `QueueCheck`, and most of them are wrong in some way.

In Python the method is `first_broken`.
