Write `jumpReport(first, last, k)` on a stretch of match runs. `first` and `last` are iterators marking the stretch (`last` is just past its end; the stretch is never empty). Return a `std::array<long long, 3>`:

1. the sum of runs of the stretch's 1st match and every `k`-th match after it (places `0, k, 2k, ...` while inside the stretch);
2. how many matches of the stretch come **after** the last match you added;
3. the runs of the `k`-th match counted from the end of the stretch (`k = 1` is its last match), or `-1` if the stretch is shorter than `k`.

`k` can be much larger than the scorebook. The program reads `n` matches and prints the three numbers for each stretch `l` to `r`.
