In the hostel common room, Kabir writes the Fibonacci numbers on the whiteboard: `0, 1, 1, 2, 3, 5, 8, ...`. Each one is the sum of the two before it. His roommate Isha writes the plain recursive function next to it and asks: **how many times does this function get called to find `fib(n)`?**

The function is:

- `fib(0) = 0` and `fib(1) = 1` (the base cases, no further calls).
- `fib(n) = fib(n - 1) + fib(n - 2)` for `n ≥ 2`.

Every call counts once, the base-case calls too, and the first call `fib(n)` itself too. So the number of calls is `calls(n) = 1 + calls(n - 1) + calls(n - 2)`, with `calls(0) = calls(1) = 1`.

You get `t` questions. For each `n`, **print `fib(n)` and the number of calls**, separated by one space.

Write one recursive function:

- `fib(n)` returns `fib(n)` using exactly the recursion above, and adds 1 to a global counter `calls` each time it runs.
- Before each question, set `calls` back to 0.

`n` is at most 30, so one question makes at most about 2.7 million calls, and the recursion is at most 30 calls deep.
