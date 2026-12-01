- **Idea**: turn "what is the best x?" into "**can it be done with x?**". If the yes/no answers run F...F T...T, the best x is the first true; if they run T...T F...F, it is the last true.
- **Template** (the only one in this course): closed `lo..hi`, `while (lo <= hi)`, `mid = lo + (hi - lo) / 2`. First true: `ans = mid; hi = mid - 1` on yes, `ans` starts at `hi + 1`. Last true: `ans = mid; lo = mid + 1` on yes, `ans` starts at `lo - 1`.
- **Monotone**: say why in 1 sentence. "If x works, x + 1 works, because the same plan still works." Watch out for "exactly", "divisible" and up-then-down functions.
- **Check**: usually an O(n) greedy that counts what x forces: stops, tanks, vans, closings. Charge as late as possible; make each group as big as it can be; keep the first place that is far enough. Prove it as in greedy-basics, with stays ahead or exchange.
- **Range**: `lo` is the smallest possible answer (the longest gap, 0 or 1), `hi` a value that surely works (the whole road, the full span, the slowest time). Being generous costs only a few probes.
- **Overflow**: sums and counts in `long long` / `long`; test `r > N / x` before you multiply; stop the sum when it passes the limit; keep `hi + 1` inside the type.
- **Minimise the maximum**: first true of "every group costs at most x". **Maximise the minimum**: last true of "every gap is at least d".
- **Cost**: log2(range) × check, about 60 probes even for 10^18, so O(n log(range)), plus 1 sort before the search if needed.

The revision card below holds the same facts in 1 place. Then try the hands-on task: a scholarship cap found with a last true and a 64-bit sum that stops early.
