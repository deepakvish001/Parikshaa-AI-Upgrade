import sys
import numpy as np


def ready(M):
    away = M - M.mean(axis=0)
    same = M.max(axis=0) == M.min(axis=0)
    away[:, same] = 0.0
    size = np.sqrt((away * away).sum(axis=0))
    size[same] = 1.0
    return away / size


def match_strength(X, Y):
    n = len(X)
    return ready(X).T @ ready(Y) * n / (n - 1)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, p, q = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        X = np.array(data[at:at + n * p], dtype=np.float64).reshape(n, p)
        at += n * p
        Y = np.array(data[at:at + n * q], dtype=np.float64).reshape(n, q)
        at += n * q
        for row in match_strength(X, Y):
            print(" ".join("%.6f" % v for v in row))


main()
