import sys
import numpy as np


def largest(values, N):
    return np.sort(values)[::-1][:N]


def best_tree(r, N, D, c, v):
    level = np.ones(1)
    seen = np.empty(0)
    speeds = [np.ones(1)]
    for d in range(1, D + 1):
        level = largest(np.outer(level, r).ravel(), N)
        seen = largest(np.concatenate((seen, level)), N)
        m = np.arange(1, len(seen) + 1)
        speeds.append((1.0 + np.cumsum(seen)) / (1.0 + c * d + v * m))
    top = max(s.max() for s in speeds)
    best = None
    for d, s in enumerate(speeds):
        good = np.flatnonzero(s >= top - 1e-9)
        if len(good):
            m = int(good[-1]) + (d > 0)
            if best is None or m >= best[1]:
                best = (s[good[-1]], m, d)
    return best


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        B, N, D = int(data[at]), int(data[at + 1]), int(data[at + 2])
        c, v = float(data[at + 3]), float(data[at + 4])
        r = np.array(data[at + 5:at + 5 + B], dtype=np.float64)
        at += 5 + B
        speed, nodes, depth = best_tree(r, N, D, c, v)
        print("%.9f %d %d" % (speed, nodes, depth))


main()
