At the Navratri fest of Shanti Nagar school, the maths club runs a **token machine**. Its screen shows one token number `x`, from `0` to `m − 1`. Each press of the button replaces `x` by

`f(x) = (x · x + c) mod m`

where `m` and `c` are set inside the machine. Before the first press the screen shows the starting token `x0`; we call that moment press `0`. Press `1` shows `f(x0)`, press `2` shows `f(f(x0))`, and so on.

Because there are only `m` possible tokens, sooner or later the screen shows a token it has shown before. From then on the tokens go round the same loop for ever.

**For each machine, print two numbers: the first press that shows a token the screen has already shown, and the number of different tokens in the loop.**

For example, with `m = 11`, `c = 1`, `x0 = 3` the screen shows `3, 10, 2, 5, 4, 6, 4, 6, …`. Press `6` shows `4` again (first shown at press `4`), so the first answer is `6`. The loop is `4, 6`, so the second answer is `2`.

Write two functions:

- `nextToken(x, c, m)` (in Python and C: `next_token`) returns `f(x)`;
- `repeatInfo(x0, c, m)` (in Python and C: `repeat_info`) returns the two answers.

Some facts to keep in mind:

- `x · x` can be close to `10^18`. Use 64-bit integers (`long long` in C++ and C, `long` in Java, `BigInt` in JavaScript).
- The loop can start at `x0` itself, and it can be a single token (`f(x) = x`).
- The sequence can be very long, so try to use only a few variables, not a list or a set of every token shown. This chapter's two pointers work on `x → f(x)` exactly as on a linked list.
