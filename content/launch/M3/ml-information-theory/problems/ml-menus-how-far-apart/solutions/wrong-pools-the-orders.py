import sys
import numpy as np


def menu_distances(orders):
    def entropy(x):
        return -(x * np.log2(np.where(x > 0, x, 1.0))).sum(axis=-1)

    p = orders / orders.sum(axis=1, keepdims=True)
    own = entropy(p)
    out = np.empty((len(p), len(p)))
    for a in range(len(p)):
        pool = orders[a] + orders
        mid = pool / pool.sum(axis=1, keepdims=True)
        safe = np.where(mid > 0, mid, 1.0)
        gap = -((p[a] + p) / 2 * np.log2(safe)).sum(axis=-1) - (own[a] + own) / 2
        out[a] = np.sqrt(np.maximum(gap, 0.0))
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        orders = np.array(data[at:at + n * k], dtype=np.int64).reshape(n, k)
        at += n * k
        out = np.asarray(menu_distances(orders), dtype=np.float64)
        for row in out.reshape(n, n).tolist():
            print(" ".join("%.7f" % x for x in row))


main()
