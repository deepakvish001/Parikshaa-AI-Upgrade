import sys
import numpy as np


def lighten(W, keep, r, X):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        m, n, b, keep, r = (int(v) for v in data[at:at + 5])
        at += 5
        W = np.array(data[at:at + m * n], dtype=np.float64).reshape(m, n)
        at += m * n
        X = np.array(data[at:at + b * n], dtype=np.float64).reshape(b, n)
        at += b * n
        new, saved, loss = lighten(W, keep, r, X)
        out.append("%d %.6f" % (saved, loss))
        for row in new.tolist():
            out.append(" ".join("%g" % v for v in row))
    print("\n".join(out))


main()
