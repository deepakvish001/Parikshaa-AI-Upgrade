import sys
import numpy as np


def when_decided(R, g, b, U):
    steps, n, d = R.shape
    at = np.arange(n)
    centred = R - R.mean(axis=2, keepdims=True)
    s = np.sqrt(R.var(axis=2, keepdims=True) + 1e-5)
    scores = (g * centred / s + b) @ U.T
    first = scores.argmax(axis=2)
    A = first[-1]
    wrong = first != A
    desk = np.where(wrong.any(axis=0), steps - np.argmax(wrong[::-1], axis=0), 0)
    e = np.exp(scores - scores.max(axis=2, keepdims=True))
    curve = (e[:, at, A] / e.sum(axis=2)).T
    rest = scores[-1].copy()
    rest[at, A] = -np.inf
    B = rest.argmax(axis=1)
    way = U[A] - U[B]
    parts = np.diff(centred, axis=0, prepend=0)
    shares = (parts / s[-1] * g * way).sum(axis=2).T
    return desk, curve, np.column_stack([shares, 0 * (way @ b)])


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        L, n, d, V = (int(x) for x in data[at:at + 4])
        at += 4

        def take(*shape):
            nonlocal at
            size = int(np.prod(shape))
            at += size
            return np.array(data[at - size:at], dtype=np.float64).reshape(shape)

        R, g, b, U = take(L + 1, n, d), take(d), take(d), take(V, d)
        desk, curve, shares = when_decided(R, g, b, U)
        for i in range(n):
            print(int(desk[i]))
            print(" ".join("%.6f" % x for x in curve[i]))
            print(" ".join("%.6f" % x for x in shares[i]))


main()
