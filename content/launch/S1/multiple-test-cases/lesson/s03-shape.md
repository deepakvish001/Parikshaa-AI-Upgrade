Every multi-test program has the same skeleton:

```text
read t
repeat t times:
    read this case's input
    solve it
    print this case's answer
```

There are two common ways to write "repeat t times":

- `while (t--)` in C++ (`while (t-- > 0)` in Java). It checks t, then lowers it by 1: with t = 3 it checks 3, 2, 1 (true) and stops at 0. After the loop t is -1.
- `for (int tc = 1; tc <= t; tc++)`. Longer, but you know which case you are in, for output like `Case #2: 9`.

Example 2 uses the `for` form. Each case gives n and then n numbers; print the largest. Everything for one case lives **inside** the loop body: `n`, `best` and `x` are made fresh in every round. For the input in the code box the answers are `9`, `-5` and `8`.

One rule follows from this shape: **read the whole case**, even when you know the answer early. If you `break` out of the inner loop after half of the numbers, the rest stay in the input, and the next case reads them as its own n.
