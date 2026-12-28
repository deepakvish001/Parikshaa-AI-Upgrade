import sys
import numpy as np


def learn_and_tell(X, y, Xv, yv, Xnew):
    rng = np.random.default_rng(0)
    mid, wide = X.mean(axis=0), X.std(axis=0)
    wide = np.where(wide > 0, wide, 1.0)
    X, Xv, Xnew = (X - mid) / wide, (Xv - mid) / wide, (Xnew - mid) / wide
    hidden = 16
    W = rng.normal(0.0, 0.5, (X.shape[1], hidden))
    b = rng.normal(0.0, 0.5, hidden)
    u = rng.normal(0.0, 0.25, hidden)
    c = np.zeros(1)
    parts = [W, b, u, c]
    speeds = [np.zeros_like(p) for p in parts]

    def scores(Z):
        return np.tanh(Z @ W + b) @ u + c

    best, kept, bad = np.inf, None, 0
    for _ in range(400):
        order = rng.permutation(len(y))
        for a in range(0, len(y), 16):
            rows = order[a:a + 16]
            h = np.tanh(X[rows] @ W + b)
            miss = (1.0 / (1.0 + np.exp(-(h @ u + c))) - y[rows]) / len(rows)
            back = np.outer(miss, u) * (1.0 - h * h)
            slopes = (X[rows].T @ back, back.sum(axis=0), h.T @ miss, miss.sum(keepdims=True))
            for p, speed, g in zip(parts, speeds, slopes):
                speed *= 0.9
                speed += g
                p -= 0.1 * speed
        s = scores(Xv)
        loss = float(np.mean(np.logaddexp(0.0, s) - yv * s))
        if loss < best - 1e-4:
            best, kept, bad = loss, [p.copy() for p in parts], 0
        else:
            bad += 1
            if bad == 50:
                break
    for p, good in zip(parts, kept):
        p[:] = good
    return (scores(Xnew) > 0).astype(int)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, v, m = [int(x) for x in data[at + 1:at + 4]]
        at += 4
        pots = np.array(data[at:at + 11 * (n + v)], dtype=np.float64).reshape(n + v, 11)
        at += 11 * (n + v)
        new = np.array(data[at:at + 10 * m], dtype=np.float64).reshape(m, 10)
        at += 10 * m
        out = learn_and_tell(pots[:n, :10], pots[:n, 10], pots[n:, :10], pots[n:, 10], new)
        print(" ".join(str(int(x)) for x in out))


main()
