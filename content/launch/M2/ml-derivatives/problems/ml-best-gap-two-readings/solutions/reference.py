import sys
import numpy as np


def best_gaps(eps, m2, m3, lo, hi):
    def free(top, bend, power):
        # no bend: the error only falls (go to hi), or it is 0 everywhere (go to lo)
        h = np.where(eps > 0, np.inf, 0.0)
        some = bend > 0
        h[some] = (top[some] / bend[some]) ** power
        return np.clip(h, lo, hi)

    h1 = free(4.0 * eps, m2, 1.0 / 2.0)
    h2 = free(3.0 * eps, m3, 1.0 / 3.0)
    e1 = m2 * h1 / 2.0 + 2.0 * eps / h1
    e2 = m3 * h2 ** 2 / 6.0 + eps / h2
    return np.stack([h1, e1, h2, e2], axis=1)


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    table = np.array(data[1:1 + 5 * n], dtype=np.float64).reshape(n, 5)
    out = best_gaps(*(table[:, j].copy() for j in range(5)))
    for row in out:
        print("%.9f %.9f %.9f %.9f" % tuple(row))


main()
