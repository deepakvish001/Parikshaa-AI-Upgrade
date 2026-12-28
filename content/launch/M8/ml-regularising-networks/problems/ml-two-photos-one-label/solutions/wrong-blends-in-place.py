import sys
import numpy as np


def blend_and_score(x, y, perm, lam, W, b):
    share = lam[:, None]
    mixed = x.copy()
    for i in range(len(x)):
        mixed[i] = lam[i] * mixed[i] + (1.0 - lam[i]) * mixed[perm[i]]
    z = mixed @ W + b
    z = z - z.max(axis=1, keepdims=True)
    log_p = z - np.log(np.exp(z).sum(axis=1, keepdims=True))
    rows = np.arange(len(x))
    losses = -lam * log_p[rows, y] - (1.0 - lam) * log_p[rows, y[perm]]
    return mixed, losses


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, k = [int(v) for v in data[at:at + 3]]
        at += 3
        x = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        y = np.array(data[at:at + n], dtype=np.int64)
        perm = np.array(data[at + n:at + 2 * n], dtype=np.int64)
        lam = np.array(data[at + 2 * n:at + 3 * n], dtype=np.float64)
        at += 3 * n
        W = np.array(data[at:at + d * k], dtype=np.float64).reshape(d, k)
        at += d * k
        b = np.array(data[at:at + k], dtype=np.float64)
        at += k
        mixed, losses = blend_and_score(x, y, perm, lam, W, b)
        for row in mixed.tolist():
            print(" ".join("%.8f" % v for v in row))
        print(" ".join("%.8f" % v for v in losses.tolist()))


main()
