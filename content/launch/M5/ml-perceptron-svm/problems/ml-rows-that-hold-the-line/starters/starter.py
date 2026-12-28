import sys
import numpy as np


def rebuild_line(X, y, alpha, cap):
    # TODO: return w, b and the kinds
    return np.zeros(X.shape[1]), 0.0, np.zeros(len(y), dtype=np.int64)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        table = np.array(data[at:at + n * (d + 3)], dtype=np.float64).reshape(n, d + 3)
        at += n * (d + 3)
        w, b, kinds = rebuild_line(table[:, :d].copy(), table[:, d].copy(), table[:, d + 1].copy(), table[:, d + 2].copy())
        print(" ".join("%.9f" % (v + 0.0) for v in [b, *w]))
        print(" ".join(str(int(v)) for v in kinds))


main()
