In the maths club at Kendriya Vidyalaya, Ms. Iyer writes pairs of numbers `b` and `e` on the board and asks for **`b` to the power `e`**. The base `b` can be **negative**, and the answers get huge, so the club writes down only the remainder: **print `b^e` modulo `1000000007`**, as a number from `0` to `1000000006`.

You get `t` pairs. Write it with one recursive function and no loop:

- `powMod(b, e)` returns `b^e % 1000000007`, for a base `b` that is already between `0` and `1000000006`.
- The base case is `e == 0`: `b^0 = 1` for every `b`, also for `b = 0`.
- In the recursive case, `powMod(b, e) = b · powMod(b, e - 1) % 1000000007`, using 64-bit numbers.
- **Before the first call**, map a negative `b` into `0 .. 1000000006`. In C++, Java and JavaScript, `-2 % 1000000007` is `-2`, so use `(b % 1000000007 + 1000000007) % 1000000007`.

The recursion goes at most 5001 calls deep.
