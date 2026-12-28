import sys
import numpy as np


def slow_report(values, counts, ps):
    seen = np.cumsum(counts.sum(axis=0))
    rank = np.minimum(np.ceil(ps / 100 * seen[-1]).astype(np.int64), seen[-1])
    place = np.searchsorted(seen, rank, side="left")
    return values[place]


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        s, m, q = (int(x) for x in data[at:at + 3])
        at += 3
        values = data[at:at + m].copy()
        at += m
        counts = data[at:at + s * m].reshape(s, m).copy()
        at += s * m
        ps = data[at:at + q].copy()
        at += q
        print(*[int(x) for x in slow_report(values, counts, ps)])


main()
