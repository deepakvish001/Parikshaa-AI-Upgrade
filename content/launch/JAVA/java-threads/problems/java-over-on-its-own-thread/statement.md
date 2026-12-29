Add each cricket over to a scoreboard **on a thread of its own**, and wait for that thread to finish.

**Write the class `OverJob` and the method `playOnThread`.**

- `OverJob` implements `Runnable`. `new OverJob(balls, board)` remembers one over. Its `run()` goes through `balls`: a value `-1` is a wicket, so call `board.wicket()`; any other value is runs, so call `board.addRuns(value)`.
- `static void playOnThread(Runnable job, String name)` runs `job` on a **new thread with the name `name`**, and returns only after that thread has finished.

The program around your code is written for you. It passes your job to `playOnThread` with the name `over-1`, `over-2` and so on. After each call it at once prints the name of the thread that did the work, and the runs and wickets on the board.
