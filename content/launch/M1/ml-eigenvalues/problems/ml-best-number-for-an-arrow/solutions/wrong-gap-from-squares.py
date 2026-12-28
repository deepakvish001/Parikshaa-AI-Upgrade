import sys
import numpy as np


def best_numbers(A, V):
    W = V @ A.T
    down = (V * V).sum(axis=1)
    mu = (W * V).sum(axis=1) / np.where(down == 0, 1, down)
    size = np.sqrt((W * W).sum(axis=1))
    along = mu * np.sqrt(down)
    gap = np.sqrt(np.maximum(size ** 2 - along ** 2, 0))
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
