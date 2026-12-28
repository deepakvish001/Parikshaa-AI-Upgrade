import sys
import numpy as np


def rebuild(R, C):
    return R[..., :, None] * C[..., None, :] / R.sum(axis=-1)[..., None, None]


def clipped(U, d):
    size = np.sqrt(np.mean(U * U))
    if U.ndim == 3:
        each = np.sqrt(np.mean(U * U, axis=(1, 2), keepdims=True))
        return U / np.maximum(1.0, each / d), size
    return U / max(1.0, size / d), size


def train(X, grads, cap, d, eps1, eps2):
    X = X.copy()
    R = C = V = 0.0
    rates, sizes = [], []
    for t, G in enumerate(grads, start=1):
        S = G * G + eps1
        beta = 1 - t ** -0.8
        if X.ndim == 1:
            V = beta * V + (1 - beta) * S
        else:
            R = beta * R + (1 - beta) * S.sum(axis=-1)
            C = beta * C + (1 - beta) * S.sum(axis=-2)
            V = rebuild(R, C)
        U, size = clipped(G / np.sqrt(V), d)
        rate = min(cap, 1 / np.sqrt(t)) * max(eps2, np.sqrt(np.mean(X * X)))
        X = X - rate * U
        rates.append(rate)
        sizes.append(size)
    return np.array(rates), np.array(sizes), X


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        shape = tuple(int(v) for v in rows[at].split()[1:])
        steps, cap, d, eps1, eps2 = [float(v) for v in rows[at + 1].split()]
        steps = int(steps)
        X = np.array(rows[at + 2].split(), dtype=np.float64).reshape(shape)
        grads = np.array([row.split() for row in rows[at + 3:at + 3 + steps]], dtype=np.float64).reshape((steps,) + shape)
        at += 3 + steps
        rates, sizes, last = train(X, grads, cap, d, eps1, eps2)
        for a, b in zip(rates, sizes):
            print("%.8f %.8f" % (a, b))
        print(" ".join("%.8f" % v for v in last.reshape(-1)))


main()
