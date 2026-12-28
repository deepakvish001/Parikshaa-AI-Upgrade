import sys
import numpy as np


def log_density(X, layers):
    n, d = X.shape
    h = np.array(X, dtype=np.float64)
    room = np.zeros(n)
    for layer in reversed(layers):
        if layer[0] == "affine":
            _, A, b = layer
            h = np.linalg.solve(A, (h - b).T).T
            room += np.log(np.abs(np.linalg.det(A)))
        elif layer[0] == "leaky":
            bent = h < 0
            h = np.where(bent, h / layer[1], h)
            room += bent.sum(axis=1) * np.log(layer[1])
        else:
            before = np.empty_like(h)
            before[:, layer[1]] = h
            h = before
    return -0.5 * (h * h).sum(axis=1) - 0.5 * d * np.log(2 * np.pi) - room


def main():
    data = sys.stdin.read().split()
    t, at = int(data[0]), 1
    for _ in range(t):
        n, d, L = (int(v) for v in data[at:at + 3])
        at += 3
        layers = []
        for _ in range(L):
            kind = data[at]
            at += 1
            if kind == "affine":
                A = np.array(data[at:at + d * d], dtype=np.float64).reshape(d, d)
                at += d * d
                layers.append((kind, A, np.array(data[at:at + d], dtype=np.float64)))
                at += d
            elif kind == "leaky":
                layers.append((kind, float(data[at])))
                at += 1
            else:
                layers.append((kind, np.array(data[at:at + d], dtype=np.int64)))
                at += d
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        out = np.asarray(log_density(X, layers)).reshape(-1)
        print(" ".join("%.6f" % v for v in out))


main()
