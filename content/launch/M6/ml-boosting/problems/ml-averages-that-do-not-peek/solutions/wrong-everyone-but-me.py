import sys
import numpy as np


def trade_codes(trade, day, y, prior, a, new_trade):
    n = len(trade)
    order = np.lexsort((day, trade))
    k, ys, d = trade[order], y[order], day[order]
    total = np.append(0, np.cumsum(ys))
    place = np.arange(n)
    first = np.append(True, k[1:] != k[:-1])
    start = np.maximum.accumulate(np.where(first, place, 0))
    morning = first | np.append(True, d[1:] != d[:-1])
    known = np.maximum.accumulate(np.where(morning, place, 0))
    s = total[known] - total[start]
    c = known - start
    old = np.empty(n)
    s = np.bincount(trade, weights=y)[k] - ys
    c = np.bincount(trade)[k] - 1
    old[order] = (s + a * prior) / (c + a)
    size = 1 + max(trade.max(), new_trade.max())
    missed = np.bincount(trade, weights=y, minlength=size)
    count = np.bincount(trade, minlength=size)
    new = (missed[new_trade] + a * prior) / (count[new_trade] + a)
    return old, new


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, q, prior, a = int(data[at]), int(data[at + 1]), float(data[at + 2]), float(data[at + 3])
        at += 4
        rows = []
        for size in (n, n, n, q):
            rows.append(np.array(data[at:at + size], dtype=np.int64))
            at += size
        old, new = trade_codes(rows[0], rows[1], rows[2], prior, a, rows[3])
        out.append(" ".join("%.6f" % v for v in old))
        out.append(" ".join("%.6f" % v for v in new))
    print("\n".join(out))


main()
