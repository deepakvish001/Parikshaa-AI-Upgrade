Students stand in one line. Process `q` commands (`x` is a roll number):

- `F x`: `x` joins at the front; `B x`: `x` joins at the back;
- `f`: the front student leaves; `b`: the back student leaves. Print the roll number, or `EMPTY`;
- `R`: about turn: front and back swap;
- `Q i`: print the roll number of the `i`-th student from the front, or `NONE` if there are fewer than `i`.

**Print the answer to every `f`, `b` and `Q`.**

**Every command must take `O(1)` time**, so you may not really reverse the line. Keep it in a ring buffer with a flag that says whether it is turned round, and write six functions: `joinFront(x)`, `joinBack(x)`, `leaveFront()`, `leaveBack()`, `aboutTurn()` and `personAt(i)`. The leave functions and `personAt` return `-1` when there is no answer. In Python and C the names are `join_front`, `join_back`, `leave_front`, `leave_back`, `about_turn` and `person_at`.
