import sys
import numpy as np


def habit_starts(pages, price, stay):
    n = len(pages)
    x = pages.astype(np.float64)
    one = np.concatenate(([0.0], np.cumsum(x)))
    two = np.concatenate(([0.0], np.cumsum(x * x)))
    days = np.arange(n + 1)
    best = np.full(n + 1, np.inf)
    best[0] = -price
    came = np.zeros(n + 1, dtype=np.int64)
    for e in range(stay, n + 1):
        k = e - stay + 1
        total = []
        for s in range(k):
            gap = one[e] - one[s]
            total.append(best[s] + price + two[e] - two[s] - gap * gap / (e - s))
        low = min(total)
        s = next(i for i, v in enumerate(total) if v < low + 1e-6)
        best[e], came[e] = total[s], s
    starts = []
    e = n
    while e > 0:
        e = int(came[e])
        starts.append(e)
    return starts[::-1], best[n]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, price, stay = [int(v) for v in data[at:at + 3]]
        at += 3
        pages = np.array(data[at:at + n], dtype=np.int64)
        at += n
        starts, total = habit_starts(pages, price, stay)
        print(" ".join(str(int(s)) for s in starts))
        print("%.7f" % total)


main()
