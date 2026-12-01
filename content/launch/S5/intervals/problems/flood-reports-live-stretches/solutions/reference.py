import sys
from bisect import bisect_right


def flood_reports(reports):
    # The flooded track is kept as disjoint stretches, sorted by start, in two parallel lists.
    # Stretches that touch are always joined, so no two kept stretches overlap or touch,
    # and their ends are sorted too.
    starts, ends = [], []
    total = 0
    res = []
    for k, (l, r) in enumerate(reports):
        # The new report joins every stretch with start <= r and end >= l.
        hi = bisect_right(starts, r)  # stretches 0 .. hi-1 start at or before r
        lo = hi
        while lo > 0 and ends[lo - 1] >= l:
            lo -= 1  # this stretch overlaps or touches [l, r)
        if lo < hi:
            l = min(l, starts[lo])
            r = max(r, ends[hi - 1])  # the last joined stretch has the largest end
            for j in range(lo, hi):
                total -= ends[j] - starts[j]
            del starts[lo:hi]
            del ends[lo:hi]
        starts.insert(lo, l)
        ends.insert(lo, r)
        total += r - l
        count = len(starts)
        res.append((count, total))  # viz: report
    return res


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    reports = [(int(data[1 + 2 * k]), int(data[2 + 2 * k])) for k in range(n)]
    sys.stdout.write("\n".join(f"{c} {t}" for c, t in flood_reports(reports)) + "\n")


main()
