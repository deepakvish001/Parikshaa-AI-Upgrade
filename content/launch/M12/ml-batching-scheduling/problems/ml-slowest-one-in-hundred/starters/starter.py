import sys
import numpy as np


def slow_report(values, counts, ps):
    # the team's program: find what is wrong and repair it
    seen = np.cumsum(counts[counts.sum(axis=1) > 0], axis=1)
    rank = (np.outer(seen[:, -1], ps) + 99) // 100
    place = (seen[:, None, :] < rank[:, :, None]).sum(axis=2)
    return np.rint(values[place].mean(axis=0)).astype(np.int64)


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
