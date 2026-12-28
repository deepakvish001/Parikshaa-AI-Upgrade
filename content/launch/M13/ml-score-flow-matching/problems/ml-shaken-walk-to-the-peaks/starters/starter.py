import sys
import numpy as np


def shaken_walk(X, w, M, var, sigmas, eps, Z):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return np.array(data[at - size:at], dtype=np.float64).reshape(shape)

    for _ in range(int(data[0])):
        n, d, K, L, T = [int(v) for v in data[at:at + 5]]
        eps = float(data[at + 5])
        at += 6
        w, var, sigmas = take(K), take(K), take(L)
        M, X, Z = take(K, d), take(n, d), take(L, T, n, d)
        last, share = shaken_walk(X, w, M, var, sigmas, eps, Z)
        for x in last:
            print(" ".join("%.6f" % v for v in x))
        print(" ".join("%.6f" % v for v in share))


main()
