**Write three functions** for a bus on a circle with `k` stops, numbered `0` to `k - 1`. A move `s` takes it `s` stops ahead, or `-s` stops back when `s` is negative. After the last stop comes stop `0` again.

- `full_rounds(s, k)` returns `s / k` as C computes it (the fraction is dropped, towards zero).
- `left_steps(s, k)` returns `s % k` as C computes it.
- `stop_after(now, s, k)` returns the stop, from `0` to `k - 1`, where a bus at stop `now` is after the move `s`.

The bus starts at stop `0` and gets `q` moves. The program around the functions reads the moves and prints the results.
