import sys
import numpy as np


def loss_slope_bend(X, y, c, w, V, lam):
    share = c / c.sum()
    m = y * (X @ w)
    cost = np.logaddexp(0.0, -m)
    p = np.exp(-cost)
    q = np.exp(-np.logaddexp(0.0, m))
    loss = share @ cost + lam / 2 * (w @ w)
    late = np.where(y > 0, p, q)
    slope = X.T @ (share * (late - y)) + lam * w
    curve = share * p * q
    bend = ((V @ X.T) * curve) @ X + lam * V
    return loss, slope, bend


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = np.array(data[at:at + rows * cols], dtype=np.float64).reshape(rows, cols)
        at += rows * cols
        return out
    for _ in range(int(data[0])):
        n, d, k = (int(v) for v in data[at:at + 3])
        lam, seed = float(data[at + 3]), int(data[at + 4])
        at += 5
        if seed == 0:
            y, c, w = table(1, n)[0], table(1, n)[0], table(1, d)[0]
            X = table(n, d)
            V = table(k, d)
        else:
            rng = np.random.default_rng(seed)
            y = np.where(rng.random(n) < 0.5, -1.0, 1.0)
            c = rng.integers(0, 4, n).astype(np.float64)
            w = rng.normal(size=d) / d ** 0.5
            X = rng.normal(size=(n, d))
            V = rng.normal(size=(k, d))
        loss, slope, bend = loss_slope_bend(X, y, c, w, V, lam)
        print("%.9f" % loss)
        print(" ".join("%.9f" % v for v in slope))
        for row in bend:
            print(" ".join("%.9f" % v for v in row))


main()
