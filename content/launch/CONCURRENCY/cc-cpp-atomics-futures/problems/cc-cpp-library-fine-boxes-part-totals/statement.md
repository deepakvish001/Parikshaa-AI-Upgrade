`n` fine slips stand in a row (a negative one is a refund). Cut the row into `k` neighbouring parts, in order: with `base = n / k` and `extra = n % k`, the first `extra` parts hold `base + 1` slips and the others `base`. A part can be empty.

**Write the function** `vector<long long> splitTotals(Clerk& clerk, int n, int k)`. `clerk.addUp(lo, hi)` returns the sum of the slips at positions `lo` to `hi - 1` (positions start at 0).

- Call it exactly once for every part, also for an empty part.
- Each call runs on its own new thread (never the calling thread), with all `k` calls running together.
- Return the `k` sums in the order of the parts. Use `std::async` and `std::future`.

The program prints the sums, their total, how many different helper threads did a call, and the largest number of calls running at once.
