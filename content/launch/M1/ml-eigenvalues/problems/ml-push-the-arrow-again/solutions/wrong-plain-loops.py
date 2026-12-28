import sys
import numpy as np


def echo(A, clap, k):
    x = [float(s) for s in clap / np.abs(clap).max()]
    T = A.tolist()
    g = 0.0
    for _ in range(k):
        w = []
        for row in T:
            s = 0.0
            for j in range(len(x)):
                s += row[j] * x[j]
            w.append(s)
        g = max(abs(s) for s in w)
        if g == 0:
            return [0.0] * len(x), 0.0
        x = [s / g for s in w]
    return x, g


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
