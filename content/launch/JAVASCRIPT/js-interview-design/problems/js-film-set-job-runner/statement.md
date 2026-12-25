A film set has `limit` cameras. A shot is a job: a function that returns a promise. A shot may fail and may be tried again.

**Write the class `JobRunner`.** `new JobRunner(limit)` makes a runner, and `runner.add(job, tries)` returns a promise for that shot.

- At most `limit` attempts run at one time. Waiting shots stand in one line, first in, first out.
- A shot starts at once if a camera is free.
- An attempt fails if its promise rejects, or if `job()` throws at once. If the shot has had fewer than `tries` attempts, it goes to the **back** of the line; only then is the free camera given to the front of the line.
- The promise of `add` resolves with the value of the successful attempt. It rejects only when the last allowed attempt fails, with that attempt's error.

The program around the class is written for you. It adds shots and finishes running attempts one by one, so nothing ever really waits.
