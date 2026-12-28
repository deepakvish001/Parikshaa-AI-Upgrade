import sys
import numpy as np


def cheapest_cascade(small, big, slice_of, conf, small_ok, big_ok, target):
    options = []
    for g in range(len(small)):
        mine = slice_of == g
        rows = []
        for x in np.append(np.unique(conf[mine]), 2.0):
            low = mine & (conf < x)
            right = int(big_ok[low].sum() + small_ok[mine & (conf >= x)].sum())
            cost = int(big[g] * low.sum() + (small[g] * mine.sum() if x < 2 else 0))
            rows.append((cost, -right, float(x)))
        options.append(rows)
    now = [min(rows) for rows in options]
    while -sum(r for _, r, _ in now) * 100 < target * len(conf):
        best = None
        for g, rows in enumerate(options):
            for row in rows:
                gain, pay = now[g][1] - row[1], row[0] - now[g][0]
                if gain > 0:
                    key = (pay / gain, g, row)
                    if best is None or key < best:
                        best = key
        if best is None:
            return None
        now[best[1]] = best[2]
    return sum(c for c, _, _ in now), -sum(r for _, r, _ in now), [x for _, _, x in now]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        G, n, target = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        parts = []
        for size, kind in ((G, np.int64), (G, np.int64), (n, np.int64), (n, np.float64), (n, np.int64), (n, np.int64)):
            parts.append(np.array(data[at:at + size], dtype=kind))
            at += size
        got = cheapest_cascade(*parts, target)
        if got is None:
            print(-1)
        else:
            print(got[0], got[1], *["%.3f" % x for x in got[2]])


main()
