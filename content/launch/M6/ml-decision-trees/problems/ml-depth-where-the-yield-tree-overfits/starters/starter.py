import sys
import numpy as np


def errors_by_depth(tree, X, y, X_new, y_new):
    return [0.0], [0.0], 0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        nodes, p, n, m = (int(v) for v in data[at:at + 4])
        at += 4
        table = np.array(data[at:at + 5 * nodes], dtype=np.float64).reshape(nodes, 5)
        at += 5 * nodes
        farms = np.array(data[at:at + (n + m) * (p + 1)], dtype=np.float64).reshape(n + m, p + 1)
        at += (n + m) * (p + 1)
        feature, left, right = (table[:, c].astype(np.int64) for c in (0, 2, 3))
        tree = (feature, table[:, 1], left, right, table[:, 4])
        old, new, best = errors_by_depth(tree, farms[:n, :p], farms[:n, p], farms[n:, :p], farms[n:, p])
        print(" ".join("%.6f" % v for v in old))
        print(" ".join("%.6f" % v for v in new))
        print(int(best))


main()
