Here the data structure that changes is the output buffer. The program below prints 5 lines: `ready`, the squares of 4, 7 and 9, and `done`. In each frame, compare what waits in the **buffer** with what has really reached the **screen**.

The 1st line goes out at once, because `endl` in C++ and `out.flush()` in Java force a flush. The next 4 lines only collect in the buffer until the program ends: `main` returning flushes `cout`, and the last `out.flush()` does it in Java.

Watch the frame before the end. All prints are done, yet the screen shows only `ready`. Without the last `out.flush()`, a Java program ends right there and those 4 lines are lost.
