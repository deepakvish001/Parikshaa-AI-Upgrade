import sys
import numpy as np


def sparse_step(X, W, b, V, c, rho, lam):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        at += rows * cols
        return np.array(data[at - rows * cols:at], dtype=np.float64).reshape(rows, cols)

    for _ in range(int(data[0])):
        n, d, h = [int(v) for v in data[at:at + 3]]
        rho, lam = float(data[at + 3]), float(data[at + 4])
        at += 5
        X, W, b, V, c = table(n, d), table(d, h), table(1, h)[0], table(h, d), table(1, d)[0]
        pic, fine, rates, for_b, for_W = sparse_step(X, W, b, V, c, rho, lam)
        print("%.8f %.8f" % (pic, fine))
        for row in [rates.tolist(), for_b.tolist()] + for_W.tolist():
            print(" ".join("%.8f" % v for v in row))


main()
