import sys
import numpy as np


def loss_and_pull(X, y, b, w, lam):
    n = len(X)
    z = (b + X @ w)[:, None]
    p = np.exp(-np.logaddexp(0, -z))
    z = z[:, 0]
    loss = (np.logaddexp(0, z) - y * z).mean() + lam / 2 * (w @ w)
    miss = p - y
    pull_b = miss.mean()
    pull_w = (X.T @ miss / n).mean(axis=1) + lam * w
    return loss, pull_b, pull_w


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, lam = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        start = np.array(data[at:at + d + 1], dtype=np.float64)
        at += d + 1
        table = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        loss, pull_b, pull_w = loss_and_pull(table[:, :d], table[:, d:], start[0], start[1:], lam)
        print("%.9f %.9f" % (loss, pull_b))
        print(" ".join("%.9f" % v for v in pull_w))


main()
