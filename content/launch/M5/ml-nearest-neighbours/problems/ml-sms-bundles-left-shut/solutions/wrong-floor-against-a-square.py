import sys
import numpy as np


def open_few_bundles(X, bundle, C, R, Q):
    B = len(C)
    order = np.argsort(bundle, kind="stable")
    rows = X[order]
    start = np.searchsorted(bundle[order], np.arange(B + 1)).tolist()
    apart = np.sqrt(((Q[:, None, :] - C[None, :, :]) ** 2).sum(axis=2))
    floors = np.maximum(apart - R, 0)
    turns = np.argsort(floors, axis=1, kind="stable")
    m = len(Q)
    index, dist, paid = np.zeros(m, dtype=np.int64), np.zeros(m), np.zeros(m, dtype=np.int64)
    for i in range(m):
        best, who, cost = float("inf"), -1, B
        for b in turns[i].tolist():
            if floors[i, b] > best * best:
                break
            lo, hi = start[b], start[b + 1]
            if lo == hi:
                continue
            step = rows[lo:hi] - Q[i]
            d2 = np.einsum("ij,ij->i", step, step)
            j = int(np.argmin(d2))
            cost += hi - lo
            found = (float(d2[j]) ** 0.5, int(order[lo + j]))
            if found < (best, who):
                best, who = found
        index[i], dist[i], paid[i] = who, best, cost
    return index, dist, paid


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, m, d, B = (int(x) for x in data[at:at + 4])
        at += 4
        rows = data[at:at + n * (d + 1)].reshape(n, d + 1)
        at += n * (d + 1)
        balls = data[at:at + B * (d + 1)].reshape(B, d + 1)
        at += B * (d + 1)
        Q = data[at:at + m * d].reshape(m, d).copy()
        at += m * d
        index, dist, paid = open_few_bundles(rows[:, :d].copy(), rows[:, d].copy(), balls[:, :d].copy(), balls[:, d].copy(), Q)
        for i, v, p in zip(index, dist, paid):
            print("%d %.6f %d" % (i, v, p))


main()
