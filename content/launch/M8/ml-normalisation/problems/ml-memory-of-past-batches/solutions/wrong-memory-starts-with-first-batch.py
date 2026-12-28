import sys
import numpy as np


def remember_and_use(batches, asked, m, eps):
    D = asked.shape[1]
    mean, var = np.zeros(D), np.ones(D)
    mean, var = batches[0].mean(axis=0), np.var(batches[0], axis=0, ddof=1)
    for x in batches[1:]:
        mean = (1 - m) * mean + m * x.mean(axis=0)
        var = (1 - m) * var + m * np.var(x, axis=0, ddof=1)
    rows = (asked - mean) / np.sqrt(var + eps)
    return mean, var, rows


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, D, Q = int(data[at]), int(data[at + 1]), int(data[at + 2])
        m, eps = float(data[at + 3]), float(data[at + 4])
        at += 5
        batches = []
        for _ in range(k):
            n = int(data[at])
            batches.append(np.array(data[at + 1:at + 1 + n * D], dtype=np.float64).reshape(n, D))
            at += 1 + n * D
        asked = np.array(data[at:at + Q * D], dtype=np.float64).reshape(Q, D)
        at += Q * D
        mean, var, rows = remember_and_use(batches, asked, m, eps)
        for row in [np.reshape(mean, D), np.reshape(var, D)] + list(np.reshape(rows, (Q, D))):
            print(" ".join("%.7f" % v for v in row))


main()
