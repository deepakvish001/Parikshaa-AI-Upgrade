import sys
import numpy as np


def slow_report(values, counts, ps):
    seen = np.cumsum(counts.sum(axis=0))
    rank = (ps * seen[-1] + 99) // 100
    place = np.minimum(np.searchsorted(seen, rank, side="right"), len(values) - 1)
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
