At night a section of track is closed for repair. There are `g` gangs and one controller, each on its own thread. One night goes like this:

1. Every gang reports that it has reached the site.
2. When **all** gangs have reported, the controller cuts the overhead power.
3. Only after the power is cut, the gangs work, all at their own pace.
4. When **every** gang has finished, the controller restores the power.

**Write the class `BlockWork`.** A new object is made for every night.

- `BlockWork(int gangs)`
- `void gang(Runnable report, Runnable work) throws InterruptedException`: called once by each gang thread. It runs `report.run()` at once, waits for the power cut, then runs `work.run()`.
- `void controller(Runnable cut, Runnable restore) throws InterruptedException`: called once by the controller thread. It runs `cut.run()` and later `restore.run()`, at the times given above.

A gang's work may fail by throwing a `RuntimeException`. That gang still counts as finished, and the exception must reach the caller of `gang`. The threads may arrive in any order. If they stay stuck, the program prints `STUCK`.
