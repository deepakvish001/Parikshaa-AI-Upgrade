A town bus runs on a circle with `k` stops, numbered `0` to `k - 1`. It waits at stop `0`. Then it gets `q` moves. A move `s` takes it `s` stops ahead, or `-s` stops back when `s` is negative. After the last stop comes stop `0` again.

**Write three functions.**
- `full_rounds(s, k)` returns `s / k` as C computes it (the fraction is dropped, towards zero).
- `left_steps(s, k)` returns `s % k` as C computes it.
- `stop_after(now, s, k)` returns the stop, from `0` to `k - 1`, where a bus at stop `now` is after the move `s`.

The program around them reads the moves and prints the results.
