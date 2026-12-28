import sys
import numpy as np


def best_numbers(A, V):
    W = V @ A.T
    down = (V * V).sum(axis=1)
    some = V != 0
    ratio = np.where(some, W / np.where(some, V, 1), 0)
    mu = ratio.sum(axis=1) / np.maximum(some.sum(axis=1), 1)
    gap = np.sqrt(((W - mu[:, None] * V) ** 2).sum(axis=1))
    return mu, gap


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        A = data[at:at + n * n].reshape(n, n)
        at += n * n
        V = data[at:at + m * n].reshape(m, n)
        at += m * n
        mu, gap = best_numbers(A, V)
        out += ["%.6f %.6f" % (a, b) for a, b in zip(mu, gap)]
    print("\n".join(out))


main()
