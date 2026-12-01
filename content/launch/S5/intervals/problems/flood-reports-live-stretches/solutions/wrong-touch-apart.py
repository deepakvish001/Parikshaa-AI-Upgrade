import sys
from bisect import bisect_left


# Wrong: joins a new report only with stretches it really overlaps (start < r and end > l),
# so stretches that just touch, like [0, 5) and [5, 9), are kept as two stretches.
def flood_reports(reports):
    starts, ends = [], []
    total = 0
    res = []
    for l, r in reports:
        hi = bisect_left(starts, r)
        lo = hi
        while lo > 0 and ends[lo - 1] > l:
            lo -= 1
        if lo < hi:
            l = min(l, starts[lo])
            r = max(r, ends[hi - 1])
            for j in range(lo, hi):
                total -= ends[j] - starts[j]
            del starts[lo:hi]
            del ends[lo:hi]
        starts.insert(lo, l)
        ends.insert(lo, r)
        total += r - l
        res.append((len(starts), total))
    return res


data = sys.stdin.read().split()
n = int(data[0])
reports = [(int(data[1 + 2 * k]), int(data[2 + 2 * k])) for k in range(n)]
print("\n".join(f"{c} {t}" for c, t in flood_reports(reports)))
