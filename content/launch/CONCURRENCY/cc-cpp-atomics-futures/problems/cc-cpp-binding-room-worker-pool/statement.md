The binding room of a library has `w` workers. Books to repair arrive as jobs. **The workers stay, take jobs from one queue, and when the room closes they finish every job that was accepted.**

**Write the class `Pool`**:

- `explicit Pool(int w)` starts exactly `w` worker threads.
- `void post(function<void()> job)` puts the job in a queue and returns at once, without waiting for it to run.
- `~Pool()` lets the workers finish **all** posted jobs, then joins every worker.

Rules: a free worker takes the oldest waiting job. Jobs never run on the thread that calls `post`. Different workers must be able to run jobs at the same time. Do not create a thread for each job.

The program around the class posts the jobs of each round, destroys the pool and then reports.
