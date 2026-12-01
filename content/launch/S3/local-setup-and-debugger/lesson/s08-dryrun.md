Here is a debugger session as frames. The program below should print the largest value of `{-4, -2, -7}`, which is −2. It prints `max = 0`. No flag complains, because the code is legal; the logic is wrong, and that is the debugger's job.

The plan: compile with `-g -O0` (or open the Java file in IntelliJ), put a breakpoint on the line `if (a[i] > best)`, add `best` and `a[i]` to Watch, and press Continue once per loop round. Look at the call stack too: `maxOf` sits on top of `main` while the loop runs.

Watch the moment the bug shows. `best` starts at 0, above every value in the array, so `a[i] > best` is false in all 3 rounds and `best` never changes. The fix is 1 line: start with `best = a[0]`, and the program prints `max = -2`.
