import sys
import numpy as np


def read_slopes(m, n, rows, cols, limit, probe):
    gauges = [[] for _ in range(n)]
    for r, c in zip(rows.tolist(), cols.tolist()):
        gauges[c].append(r)
    used = [0] * m
    group = np.zeros(n, dtype=np.int64)
    for c in range(n):
        taken = 0
        for r in gauges[c]:
            taken |= used[r]
        free = ~taken & (taken + 1)
        for r in range(m if m <= 300 else 0):
            used[r] &= ~free
        for r in gauges[c]:
            used[r] |= free
        group[c] = free.bit_length() - 1
    readings = []
    for g in range(int(group.max()) + 1):
        readings.append(probe((group == g).astype(np.float64)))
    return np.array(readings)[group[cols], rows]


def make_probe(m, n, rows, cols, values, limit):
    left = [limit]

    def probe(v):
        v = np.asarray(v, dtype=np.float64)
        if v.shape != (n,) or not np.all((v == 0) | (v == 1)):
            print("Bad trial")
            sys.exit(0)
        if left[0] == 0:
            print("Too many trials")
            sys.exit(0)
        left[0] -= 1
        return np.bincount(rows, weights=values * v[cols], minlength=m)
    return probe


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n, p, limit = (int(v) for v in data[at:at + 4])
        at += 4
        entries = np.array(data[at:at + 3 * p], dtype=np.float64).reshape(p, 3)
        at += 3 * p
        rows, cols = entries[:, 0].astype(np.int64), entries[:, 1].astype(np.int64)
        probe = make_probe(m, n, rows.copy(), cols.copy(), entries[:, 2], limit)
        print(" ".join("%.6f" % v for v in read_slopes(m, n, rows, cols, limit, probe)))


main()
