On a film set, a crew of `t` editors renders clips. The assistant keeps handing in jobs, and at pack-up time closes the counter.

**Write the class `CrewPool`**, a thread pool made by hand (do not use `ExecutorService` or other ready pools):

- `CrewPool(int t)` starts `t` worker threads. The same `t` threads do all the jobs.
- `boolean submit(Runnable job)`: puts the job at the back of one queue and returns `true`. After `shutdown()` it takes nothing and returns `false`.
- `void shutdown()`: closes the counter and returns at once. Every job accepted before is still done.
- `void await() throws InterruptedException`: called after `shutdown()`; returns when all accepted jobs are finished and all `t` workers have ended.
- `int failed()`: the number of jobs that failed for good.

Workers take jobs from the front of the queue. If `job.run()` throws a `RuntimeException`, the worker stays alive. After the **first** failure the same job goes to the back of the queue for one more try, even if the counter is already closed. If the second try throws too, the job has failed for good. A job may itself call `submit`; the same rules hold for it.

The program around your class is written for you. It first keeps all `t` workers busy, hands in `k` jobs, calls `shutdown()`, hands in the rest, and only then lets the workers go on. At the end it opens a second crew, waits until its workers are idle, and closes it.
