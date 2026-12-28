import sys
import numpy as np


def run_stack(X, Y, layers, cap):
    d = X.shape[1]

    def knobs(h, k):
        S, u, T, v = layers[k]
        watch = (np.arange(d) + k) % 2 == 0
        seen = h * watch
        s = cap * np.tanh(seen @ S + u) * ~watch
        shift = (seen @ T + v) * ~watch
        return s, shift

    Z, logdet = X.astype(np.float64), np.zeros(len(X))
    for k in range(len(layers)):
        s, shift = knobs(Z, k)
        S, u, _, _ = layers[k]
        seen = Z * ((np.arange(d) + k) % 2 == 0)
        logdet += (cap * np.tanh(seen @ S + u)).sum(axis=1)
        Z = Z * np.exp(s) + shift
    W = Y.astype(np.float64)
    for k in range(len(layers) - 1, -1, -1):
        s, shift = knobs(W, k)
        W = (W - shift) * np.exp(-s)
    return Z, logdet, W


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return np.array(data[at - size:at], dtype=np.float64).reshape(shape)

    for _ in range(int(data[0])):
        n, m, d, L = (int(v) for v in data[at:at + 4])
        cap = float(data[at + 4])
        at += 5
        layers = [(take(d, d), take(d), take(d, d), take(d)) for _ in range(L)]
        X, Y = take(n, d), take(m, d)
        Z, logdet, W = run_stack(X, Y, layers, cap)
        for z, one in zip(np.asarray(Z).tolist(), np.asarray(logdet).tolist()):
            print(" ".join("%.6f" % v for v in z + [one]))
        for w in np.asarray(W).tolist():
            print(" ".join("%.6f" % v for v in w))


main()
