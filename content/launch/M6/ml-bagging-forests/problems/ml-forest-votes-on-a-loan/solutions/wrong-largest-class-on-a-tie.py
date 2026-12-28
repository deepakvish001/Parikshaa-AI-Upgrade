import sys
import numpy as np


def forest_votes(proba):
    T, n, C = proba.shape
    choice = proba.argmax(axis=2)
    counts = (choice[:, :, None] == np.arange(C)).sum(axis=0)
    hard = C - 1 - counts[:, ::-1].argmax(axis=1)
    mean = proba.mean(axis=0)
    soft = (mean >= mean.max(axis=1, keepdims=True) - 1e-9).argmax(axis=1)
    return hard, soft, mean[np.arange(n), soft]


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        T, n, C = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        proba = np.array(data[at:at + T * n * C], dtype=np.float64).reshape(T, n, C)
        at += T * n * C
        hard, soft, share = forest_votes(proba)
        for i in range(n):
            out.append("%d %d %.6f" % (hard[i], soft[i], share[i]))
    print("\n".join(out))


main()
