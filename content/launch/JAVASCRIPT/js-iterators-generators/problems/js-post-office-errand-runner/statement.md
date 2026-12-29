**Write the function `run(job, lookup)`.** It drives the generator `job` to its end and returns what the job returns. A job cannot read the register itself: it `yield`s a request and waits for the answer. There are three kinds of request:

- an object `{ ask: key }`: call `lookup(key)` and send the answer back into the job. If `lookup` throws, throw that error into the job, at its `yield`.
- a generator (it has a `next` method): run it as a job of its own, by the same rules, and send its return value back. If it ends with an error, throw that error into the job.
- an object `{ stop: v }`: end this job with `job.return(v)`. Only this job stops, not the job that called it.

A job may catch an error and go on. It may also `yield` again while it is stopping or failing, from a `finally` block; such requests are served like any other. An error the job does not catch leaves `run`.
