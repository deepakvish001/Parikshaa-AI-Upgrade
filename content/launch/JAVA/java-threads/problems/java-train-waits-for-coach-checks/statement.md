A train with `k` coaches may leave only after **every coach has been checked**. Checkers report from their own threads, as `coach faults`. A coach may be reported again by mistake: only its first report counts.

**Write the class `Departure`** using a `CountDownLatch`:

- `Departure(int k)`
- `void report(int coach, int faults)`: the check of a coach.
- `long left()`: how many coaches are still unchecked.
- `int waitAndTotal() throws InterruptedException`: waits until all `k` coaches are checked, then returns the total faults of the first reports.

The program around it is written for you. A station master thread calls `waitAndTotal()` before the first report.
