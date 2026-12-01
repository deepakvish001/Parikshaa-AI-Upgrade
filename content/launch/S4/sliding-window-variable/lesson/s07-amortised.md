A `while` inside a `for` looks like O(n^2). It is not. Count the moves of each pointer, not the loops.

- `r` goes from 0 to n - 1: exactly n moves.
- `l` starts at 0 and only goes up. It never passes n. So over the **whole** run, the `while` body runs at most n times in total.

Each element enters the window once, when `r` reaches it. It leaves at most once, when `l` passes it. That is at most 2n steps. With O(1) work per step, the scan is **O(n)**.

One `while` can run many times, as when 5 bangles left at once. But those moves are used up for good. This is **amortised** analysis: one step can be slow, but the total over all steps is small.

In Worked example 2, with S = 40, `r` moved 10 times and `l` 6 times: 16 moves. The brute force did 34 additions. For n = 2·10^5, the window makes at most 4·10^5 moves. The brute force can make 2·10^10.

The proof needs one fact: `l` never moves back. If your code sets `l` back to an earlier place, the bound is gone, and the scan can be O(n^2) again.

Memory is O(1) for a sum or a count, O(alphabet) for a count array, and O(distinct values) for a map.

> **Note:** atMost(k) - atMost(k - 1) runs the scan twice. That is 2 · O(n), still O(n).
