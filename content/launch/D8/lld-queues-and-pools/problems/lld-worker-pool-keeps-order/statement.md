**Write the class `WorkerPool`**: a fixed crew of threads that does whole lists of jobs and gives the results back in the order of the list, no matter which job ends first.

- `WorkerPool(workers)` makes a pool with `workers` threads. In its whole life the pool runs jobs in these threads only.
- `run(jobs)` takes a list of functions without arguments, calls each of them once, and returns when all have ended. Jobs are started in the order of the list, and as many run together as there are free workers. It returns a list with one pair for each job, **in the order of `jobs`**:
  - `(True, value)`, where `value` is what the job returned,
  - `(False, error)`, where `error` is the exception that the job raised. Such a job disturbs neither the others nor the pool.
- `close()` ends the threads and returns when all of them have ended. A second `close()` does nothing. After closing, `run` raises `RuntimeError`.

An empty list of jobs gives an empty list. One pool is used for many lists, and two threads may call `run` at the same time: each gets the results of its own list. Nobody calls `close()` while a `run` is going on.

You may use the standard library. The program around the class is written for you. Some of its jobs wait until another job has ended, so a pool that does one job after the other can never finish; then the program prints `STUCK`.
