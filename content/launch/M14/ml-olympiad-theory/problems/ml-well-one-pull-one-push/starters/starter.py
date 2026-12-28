import sys
import numpy as np


def best_spots(a, w, c, lam, lo, hi):
    x = np.zeros(len(c))
    return x, np.zeros(len(c))


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, q = int(data[at]), int(data[at + 1])
        at += 2
        a = np.array(data[at:at + n], dtype=np.float64)
        w = np.array(data[at + n:at + 2 * n], dtype=np.int64)
        at += 2 * n
        offers = np.array(data[at:at + 4 * q], dtype=np.float64).reshape(q, 4)
        at += 4 * q
        x, value = best_spots(a, w, *(offers[:, j].copy() for j in range(4)))
        out += ["%.9f %.6f" % p for p in zip(x, value)]
    print("\n".join(out))


main()
