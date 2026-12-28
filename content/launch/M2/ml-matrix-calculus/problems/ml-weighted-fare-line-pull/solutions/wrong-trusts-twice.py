import sys
import numpy as np


def loss_and_pull(X, y, s, w, b, lam):
    miss = X @ w + b - y[:, 0]
    total = s.sum()
    p = s / total if total > 0 else np.zeros_like(s)
    miss = s * miss
    pm = miss / total if total > 0 else np.zeros_like(s)
    loss = pm @ miss + lam * (w @ w)
    return loss, 2 * pm.sum(), 2 * (pm @ X) + 2 * lam * w


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        at += rows * cols
        return np.array(data[at - rows * cols:at], dtype=np.float64).reshape(rows, cols)

    out = []
    for _ in range(int(data[0])):
        n, d, q, lam = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        rides = table(n, d + 2)
        guesses = table(q, d + 1)
        X, y, s = rides[:, :d].copy(), rides[:, d:d + 1].copy(), rides[:, d + 1].copy()
        for g in guesses:
            loss, pull_b, pull_w = loss_and_pull(X, y, s, g[:d].copy(), float(g[d]), lam)
            out.append("%.9f %.9f " % (loss, pull_b) + " ".join("%.9f" % v for v in pull_w))
    print("\n".join(out))


main()
