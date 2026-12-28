import sys
import numpy as np


def fit_counts(X, W, b, U, c, top, power, rate, steps):
    full = X > 0
    logs = np.log(np.where(full, X, 1.0))
    F = np.where(full, (X / top) ** power, 0.0)
    W, b, U, c = W.copy(), b.copy(), U.copy(), c.copy()
    HW, Hb, HU, Hc = np.ones_like(W), np.ones_like(b), np.ones_like(U), np.ones_like(c)
    def misses():
        return W @ U.T + b[:, None] + c - logs
    def move(z, g, h):
        h[...] = 1.0 + g * g
        z -= rate * g / np.sqrt(h)
    losses = [(F * misses() ** 2).sum()]
    for step in range(steps):
        P = 2.0 * F * misses()
        move(W, P @ U, HW)
        move(b, P.sum(axis=1), Hb)
        P = 2.0 * F * misses()
        GU, Gc = P.T @ W, P.sum(axis=0)
        move(U, GU, HU)
        move(c, Gc, Hc)
        losses.append((F * misses() ** 2).sum())
    return losses, W, b, U, c


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        R, C, d, steps = [int(x) for x in data[at:at + 4]]
        top, power, rate = [float(x) for x in data[at + 4:at + 7]]
        at += 7
        parts = []
        for shape in ((R, C), (R, d), (R,), (C, d), (C,)):
            size = int(np.prod(shape))
            parts.append(np.array(data[at:at + size], dtype=np.float64).reshape(shape))
            at += size
        X, W, b, U, c = parts
        losses, W, b, U, c = fit_counts(X, W, b, U, c, top, power, rate, steps)
        for row in [list(losses)] + W.tolist() + [b.tolist()] + U.tolist() + [c.tolist()]:
            out.append(" ".join(["%.6f" % x for x in row]))
    print("\n".join(out))


main()
