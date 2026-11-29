Ishaan plays a game on his old calculator. He types a number `n`. Then, until the display shows `1`, he presses one key per **step**:

- if the number is even, he presses `÷ 2`;
- if the number is odd (and not 1), he presses `− 1`.

Write `f(n)` for the number of steps. So `f(1) = 0`, `f(n) = 1 + f(n / 2)` for even `n`, and `f(n) = 1 + f(n − 1)` for odd `n > 1`. For example `7 → 6 → 3 → 2 → 1`, so `f(7) = 4`.

His sister Tara writes the rule as a recursive function `steps(n, level)`, where `level` is the number of the current frame on the call stack (the first call is frame 1, the call it makes is frame 2, and so on). She wants to know two things for each `n`.

You get `t` numbers. **For each `n`, print two numbers on one line: `f(n)`, and the number of frames on the call stack at its deepest point when `steps(n, 1)` runs.**

Write it with recursion. `n` can be as large as `10^18`, so use a 64-bit number (`long long` in C++ and C, `long` in Java, `BigInt` in JavaScript). For `n = 1` there are no steps, but the call `steps(1, 1)` itself is one frame.
