import sys
import numpy as np


def pass_back(name, Z, G):
    if name == "relu":
        return G * (Z > 0)
    small = np.exp(-np.abs(Z))
    s = np.where(Z >= 0, 1.0, small) / (1 + small)
    return G * np.exp(-Z) / (1 + np.exp(-Z)) ** 2


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        name, n, m = data[at], int(data[at + 1]), int(data[at + 2])
        at += 3
        Z = np.array(data[at:at + n * m], dtype=np.float64).reshape(n, m)
        at += n * m
        G = np.array(data[at:at + n * m], dtype=np.float64).reshape(n, m)
        at += n * m
        Z_in, G_in = Z.copy(), G.copy()
        D = pass_back(name, Z_in, G_in)
        if not (np.array_equal(Z, Z_in) and np.array_equal(G, G_in)):
            print("an input was changed")
            continue
        for row in D:
            print(" ".join("%.6f" % (v + 0.0) for v in row))


main()
