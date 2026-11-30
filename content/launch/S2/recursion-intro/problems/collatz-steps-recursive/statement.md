In the school maths club, Kavya plays a number game with her friends. Start with a number `n`. In one **step**:

- if `n` is even, it becomes `n / 2`;
- if `n` is odd, it becomes `3n + 1`.

Keep going until the number is `1`. For example, `5 → 16 → 8 → 4 → 2 → 1` takes 5 steps. Nobody has ever found a start that does not reach 1, and for every `n` in this problem it does.

You get `t` numbers. **For each `n`, print how many steps it takes to reach 1.** If `n` is already `1`, the answer is `0`.

Write it as a recursive function `stepsToOne(n)` (in Python and C: `steps_to_one`):

- the base case is `n = 1`: no steps are needed;
- otherwise do one step to get the next number, and the answer is `1 + stepsToOne(next)`.

The numbers on the way can get much bigger than `n`: for some `n` below `10^6` they pass `5 · 10^10`. Use a 64-bit number for `n` (`long long` in C++ and C, `long` in Java).
