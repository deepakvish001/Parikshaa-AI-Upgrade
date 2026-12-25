A library keeps `n` fine slips in one long row. A negative slip is a refund. The head librarian asks `k` helpers to add them, **one helper for one part, all working at the same time**.

The row is cut into `k` neighbouring parts, in order. Let `base = n / k` and `extra = n % k`. The first `extra` parts hold `base + 1` slips, the others hold `base`. A part can be empty.

**Write the function** `vector<long long> splitTotals(Clerk& clerk, int n, int k)`. `clerk.addUp(lo, hi)` returns the sum of the slips with positions `lo` to `hi - 1` (positions start at 0). Call it exactly once for every part, also for an empty part, each call on its own new thread (never on the calling thread), with all `k` calls running together. Return the `k` sums in the order of the parts. Use `std::async` and `std::future`.

The program prints the sums, their total, how many different helper threads did a call, and the largest number of calls that were running at once.
