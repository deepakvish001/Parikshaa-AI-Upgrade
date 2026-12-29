**Write the class `JobRunner`.** `new JobRunner(limit)` makes a runner, and `runner.add(job, tries)` returns a promise for that job. A job is a function that returns a promise (a camera shot).

- At most `limit` attempts run at one time. Waiting jobs stand in one line, first in, first out.
- A job starts at once if a slot is free.
- An attempt fails if its promise rejects, or if `job()` throws at once. If the job has had fewer than `tries` attempts, it goes to the **back** of the line; only then is the free slot given to the front of the line.
- The promise of `add` resolves with the value of the successful attempt. It rejects only when the last allowed attempt fails, with that attempt's error.

The program around the class is written for you. It adds jobs and finishes running attempts one by one, so nothing ever really waits.
