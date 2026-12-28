import sys
import numpy as np


def separate_hums(X, m):
    Xc = X - X.mean(axis=0)
    values, E = np.linalg.eigh(Xc.T @ Xc / (len(X) - 1))
    M = np.diag(1 / Xc.std(axis=0, ddof=1))
    Z = Xc @ M
    z1, z2 = Z[:, 0], Z[:, 1]

    def g(y):
        square = y * y
        return (square * square).mean() / square.mean() ** 2 - 3

    scores = np.empty(m)
    for k in range(m):
        theta = np.pi / 2 * k / m
        co, si = np.cos(theta), np.sin(theta)
        scores[k] = abs(g(co * z1 + si * z2)) + abs(g(co * z2 - si * z1))
    top = scores.max()
    first = int(np.argmax(scores >= top - 1e-9))
    return Z, 90 * first / m, top


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        X = np.array(data[at:at + 2 * n], dtype=np.float64).reshape(n, 2)
        at += 2 * n
        kept = X.copy()
        Z, angle, score = separate_hums(X, m)
        if not np.array_equal(X, kept):
            print("input changed")
            continue
        print("%.6f %.6f" % (angle, score))
        print("\n".join("%.6f %.6f" % (a, b) for a, b in Z.tolist()))


main()
