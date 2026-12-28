import sys
import numpy as np


def echo(A, clap, k):
    x = clap / np.abs(clap).max()
    g = 0.0
    for _ in range(k):
        w = A @ x
        g = np.abs(w).max()
        if g == 0:
            return np.zeros(len(clap)), 0.0
        x, old = w, np.abs(x).max()
    return x / g, g / old


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        A = data[at:at + n * n].reshape(n, n)
        at += n * n
        clap = data[at:at + n]
        at += n
        x, g = echo(A, clap, k)
        print("%.6f" % g)
        print(" ".join("%.6f" % v for v in x))


main()
