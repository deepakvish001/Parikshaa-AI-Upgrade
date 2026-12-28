import sys
import numpy as np


def coarse_step(W, levels, block, A, B, alpha, X, Y, lr):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n, r, k, block, alpha = (int(x) for x in data[at:at + 6])
        lr = float(data[at + 6])
        at += 7
        parts = []
        for shape in ((16,), (m, n), (r, n), (m, r), (k, n), (k, m)):
            size = int(np.prod(shape))
            parts.append(np.array(data[at:at + size], dtype=np.float64).reshape(shape))
            at += size
        levels, W, A, B, X, Y = parts
        worst, before, after, new_A, new_B = coarse_step(W, levels, block, A, B, alpha, X, Y, lr)
        print("%.8f %.8f %.8f" % (worst, before, after))
        for row in list(new_A) + list(new_B):
            print(" ".join("%.8f" % (x + 0.0) for x in row))


main()
