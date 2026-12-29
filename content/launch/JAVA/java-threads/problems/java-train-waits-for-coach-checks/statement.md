**Write the class `Departure`** using a `CountDownLatch`, so that a train with `k` coaches leaves only after **every coach has been checked**.

- `Departure(int k)`
- `void report(int coach, int faults)`: the check of a coach, as `coach faults`. Checkers call it from their own threads. A coach may be reported again by mistake: only its first report counts.
- `long left()`: how many coaches are still unchecked.
- `int waitAndTotal() throws InterruptedException`: waits until all `k` coaches are checked, then returns the total faults of the first reports.

The program around it is written for you. A station master thread calls `waitAndTotal()` before the first report.
