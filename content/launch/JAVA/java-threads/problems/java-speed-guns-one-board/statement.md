A cricket ground shows the **fastest ball** on one board. Several speed guns can report at the same moment, each on its own thread.

**Write the class `SpeedBoard`** using `AtomicInteger`, without `synchronized`.

- `void report(int speed)`: if `speed` is larger than the value on the board, the board must take it. Call `Gate.pause()` **after you have read the board's value and before you change the board**.
- `int fastest()` returns the value on the board, `0` if nothing was reported.
- `void reset()` sets the board back to `0`.

After any group of reports the board must show the largest of them, however the threads run. The program around the class is written for you and makes the calls; `reset` never runs while guns are reporting.
