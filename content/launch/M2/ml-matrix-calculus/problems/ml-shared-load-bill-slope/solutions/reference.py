import sys
import numpy as np


def bill_and_slope(X, A, b):
    bills = ((X @ A) * X).sum(axis=1) + X @ b
    slopes = X @ (A + A.T) + b
    return bills, slopes


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        at += rows * cols
        return np.array(data[at - rows * cols:at], dtype=np.float64).reshape(rows, cols)

    out = []
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        A = table(d, d)
        b = table(1, d)[0]
        X = table(n, d)
        bills, slopes = bill_and_slope(X, A, b)
        for r in range(n):
            out.append("%.6f " % bills[r] + " ".join("%.6f" % v for v in slopes[r]))
    print("\n".join(out))


main()
