**Write the class `BlockWork`** to coordinate `g` gang threads and one controller thread. A new object is made for every night, which goes like this:

1. Every gang reports that it has reached the site.
2. When **all** gangs have reported, the controller cuts the overhead power.
3. Only after the power is cut, the gangs work, all at their own pace.
4. When **every** gang has finished, the controller restores the power.

- `BlockWork(int gangs)`
- `void gang(Runnable report, Runnable work) throws InterruptedException`: called once by each gang thread. It runs `report.run()` at once, waits for the power cut, then runs `work.run()`.
- `void controller(Runnable cut, Runnable restore) throws InterruptedException`: called once by the controller thread. It runs `cut.run()` and later `restore.run()`, at the times given above.

A gang's work may fail by throwing a `RuntimeException`. That gang still counts as finished, and the exception must reach the caller of `gang`. The threads may arrive in any order. If they stay stuck, the program prints `STUCK`.
