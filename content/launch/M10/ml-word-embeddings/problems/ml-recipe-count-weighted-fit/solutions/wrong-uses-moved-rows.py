import sys
import numpy as np


def fit_counts(X, W, b, U, c, top, power, rate, steps):
    full = X > 0
    logs = np.log(np.where(full, X, 1.0))
    F = np.where(full, np.minimum(X / top, 1.0) ** power, 0.0)
    values = [W.copy(), b.copy(), U.copy(), c.copy()]
    history = [np.ones_like(z) for z in values]
    losses = []
    for step in range(steps + 1):
        W, b, U, c = values
        miss = W @ U.T + b[:, None] + c - logs
        losses.append((F * miss * miss).sum())
        if step == steps:
            break
        P = 2.0 * F * miss
        gradients = [P @ U, P.sum(axis=1), P.T @ W, P.sum(axis=0)]
        for q, (z, h) in enumerate(zip(values, history)):
            if q == 2:
                P = 2.0 * F * (W @ U.T + b[:, None] + c - logs)
                gradients = gradients[:2] + [P.T @ W, P.sum(axis=0)]
            h += gradients[q] * gradients[q]
            z -= rate * gradients[q] / np.sqrt(h)
    return losses, values[0], values[1], values[2], values[3]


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
