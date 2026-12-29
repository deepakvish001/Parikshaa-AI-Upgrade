Make two threads, a dhol (side `0`) and a tasha (side `1`), play in turns: `a` beats of the dhol, then `b` beats of the tasha, and so on. The dhol has `x` beats in all and the tasha has `y`.

**Write the class `DrumTurns`.** It has the constructor `DrumTurns(int a, int b, int x, int y)` and the method `void beat(int side, Runnable hit) throws InterruptedException`. The dhol thread calls `beat(0, hit)` exactly `x` times and the tasha thread calls `beat(1, hit)` exactly `y` times.

A call waits until it is that side's turn and then runs `hit.run()` once.

- A turn ends after the side's full number of beats (`a` or `b`), or when that side has no beats left.
- If the other side has no beats left, the same side just goes on.
- The dhol starts, unless `x` is `0`.

No call may stay waiting for ever. The program around the class is written for you: it starts the tasha thread first and prints `STUCK` if no beat happens for a while.
