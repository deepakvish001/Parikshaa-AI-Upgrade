import sys
import numpy as np


def loss_and_pull(X, y, s, w, b, lam):
    n, d = X.shape
    X, y, s, w = X.tolist(), y[:, 0].tolist(), s.tolist(), w.tolist()
    total = sum(s)
    loss, pull_b, pull_w = 0.0, 0.0, [0.0] * d
    for i in range(n):
        if s[i] == 0:
            continue
        guess = b
        for k in range(d):
            guess += X[i][k] * w[k]
        miss = guess - y[i]
        share = s[i] / total
        loss += share * miss * miss
        pull_b += 2 * share * miss
        for k in range(d):
            pull_w[k] += 2 * share * miss * X[i][k]
    for k in range(d):
        loss += lam * w[k] ** 2
        pull_w[k] += 2 * lam * w[k]
    return loss, pull_b, pull_w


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
