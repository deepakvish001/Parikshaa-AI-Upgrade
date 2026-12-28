import sys
import numpy as np


def best_turn(parent, kind, weight, points):
    n = len(parent)
    par, kinds, w = parent.tolist(), kind.tolist(), weight.tolist()
    start = {0: 0.0, 1: -float("inf"), 2: float("inf"), 3: 0.0}
    value = [start[k] for k in kinds]
    total = [0] * n
    ends = points.tolist()
    for i in range(n - 1, -1, -1):
        if kinds[i] == 0:
            value[i] = ends[i]
        elif kinds[i] == 3:
            value[i] /= total[i]
        if i == 0:
            break
        p, v = par[i], value[i]
        if kinds[p] == 1:
            value[p] = max(value[p], v)
        elif kinds[p] == 2:
            value[p] = min(value[p], v)
        else:
            value[p] += w[i] * v
            total[p] += w[i]
    go = -1
    if kinds[0] == 1:
        good = (parent == 0) & (np.array(value) >= value[0] - 1e-9)
        go = int(np.nonzero(good)[0][-1])
    return value[0], go


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        parent, kind, weight = np.array(data[at:at + 3 * n], dtype=np.int64).reshape(3, n)
        at += 3 * n
        points = np.array(data[at:at + n], dtype=np.float64)
        at += n
        value, go = best_turn(parent, kind, weight, points)
        print("%.6f %d" % (value, go))


main()
