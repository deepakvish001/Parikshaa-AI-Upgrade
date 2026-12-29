A machine shows a token `x` from `0` to `m − 1`. Each press replaces `x` by

`f(x) = (x · x + c) mod m`

It starts at token `x0` (press `0`). Press `1` shows `f(x0)`, press `2` shows `f(f(x0))`, and so on. Sooner or later a token appears again, and then the tokens go round the same loop for ever.

**For each machine, print the first press that shows a token already shown, and the number of different tokens in the loop.**

For example, with `m = 11`, `c = 1`, `x0 = 3` the screen shows `3, 10, 2, 5, 4, 6, 4, 6, …`. Press `6` shows `4` again, and the loop is `4, 6`, so the answer is `6` and `2`.

Write two functions:

- `nextToken(x, c, m)` (in Python and C: `next_token`) returns `f(x)`;
- `repeatInfo(x0, c, m)` (in Python and C: `repeat_info`) returns the two answers.

- `x · x` can be close to `10^18`: use 64-bit integers (`long long` in C++ and C, `long` in Java, `BigInt` in JavaScript).
- The loop can start at `x0`, and can be a single token (`f(x) = x`).
- The sequence can be very long, so use only a few variables, not a list or set of every token. Two pointers work on `x → f(x)` as on a linked list.
