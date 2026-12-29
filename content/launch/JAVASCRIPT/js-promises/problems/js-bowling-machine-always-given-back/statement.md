**Write `useMachine(take, job, give)`,** which returns a promise for one practice with a shared bowling machine. Each of the three functions may answer at once or with a promise:

- `take()` returns a promise for the machine's number. It may reject.
- `job(number)` is the batting practice. It returns a value or a promise, or it throws.
- `give(number)` puts the machine back. It returns a value or a promise, or it throws.

Rules:

- Take the machine, then run the job with its number.
- If the machine was taken, call `give` with the same number exactly once, **after the job has finished**, however it ended.
- Do not settle before what `give` returns has finished.
- The result is the job's outcome. What `give` returns is ignored. But if `give` throws or rejects, the result is rejected with that reason instead.
- If `take` rejects, call nothing else and reject with its reason.
