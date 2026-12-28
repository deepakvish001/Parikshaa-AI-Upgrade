import sys
import numpy as np


def best_turn(parent, kind, weight, points):
    n = len(parent)
    below = [[] for _ in range(n)]
    for i in range(1, n):
        below[parent[i]].append(i)

    def worth(i):
        if kind[i] == 0:
            return points[i]
        values = [worth(c) for c in below[i]]
        if kind[i] == 1:
            return max(values)
        if kind[i] == 2:
            return min(values)
        return sum(weight[c] * v for c, v in zip(below[i], values)) / sum(weight[c] for c in below[i])

    value = worth(0)
    go = -1
    if kind[0] == 1:
        go = min(c for c in below[0] if worth(c) >= value - 1e-9)
    return value, go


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
