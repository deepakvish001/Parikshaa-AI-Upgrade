A cricket club writes the runs of its `n` matches in a scorebook, in order. The coach studies a stretch of it, from match `l` to match `r`, with a step `k`.

**Write the function `jumpReport(first, last, k)`.** `first` and `last` are iterators that mark the stretch (`last` is just past its end, and the stretch is never empty). It returns a `std::array<long long, 3>`:

1. the sum of the runs of the 1st match of the stretch, then every `k`-th match after it (places `0, k, 2k, ...` of the stretch, while they are inside it);
2. how many matches of the stretch come **after** the last match you added;
3. the runs of the `k`-th match counted from the end of the stretch (`k = 1` is its last match), or `-1` if the stretch is shorter than `k`.

`k` can be much larger than the scorebook. The program around the function reads the input and prints the three numbers.
