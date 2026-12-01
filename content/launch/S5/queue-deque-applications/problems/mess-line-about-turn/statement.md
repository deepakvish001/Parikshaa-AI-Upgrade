The mess of a hostel in Pune serves dinner through a long corridor with a window at **each** end. Students stand in one line along the corridor, and only one window is open at a time: the line's **front** is the end next to the open window. Sometimes the cook shouts "about turn!", closes the open window and opens the one at the other end. Nobody moves, but now the old back of the line is its front.

There are `q` commands, one per line. `x` is a roll number.

- `F x`: student `x` joins at the front (the open-window end).
- `B x`: student `x` joins at the back.
- `f`: the student at the front is served and leaves. Print their roll number, or `EMPTY`.
- `b`: the student at the back gives up and leaves. Print their roll number, or `EMPTY`.
- `R`: about turn. The front and the back swap.
- `Q i`: print the roll number of the `i`-th student from the front, or `NONE` if fewer than `i` students are in the line.

**Run the commands in order and print the answer to every `f`, `b` and `Q`.**

The line can be long and the cook shouts often, so **every command must take `O(1)` time**: you may not really reverse the line. Keep the line in a ring buffer with a flag that says whether the line is turned round, and write six functions: `joinFront(x)`, `joinBack(x)`, `leaveFront()`, `leaveBack()`, `aboutTurn()` and `personAt(i)`. The leave functions and `personAt` return `-1` when there is no answer. In Python and C the names are `join_front`, `join_back`, `leave_front`, `leave_back`, `about_turn` and `person_at`.
