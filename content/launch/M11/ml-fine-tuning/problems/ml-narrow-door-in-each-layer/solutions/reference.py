import sys
import numpy as np


def through_layers(X, layers):
    x = plain = X
    trained = frozen = 0
    for W, b, D, U in layers:
        h = np.maximum(x @ W.T + b, 0.0)
        x = h + np.maximum(h @ D.T, 0.0) @ U.T
        plain = np.maximum(plain @ W.T + b, 0.0)
        trained += D.size + U.size
        frozen += W.size + b.size
    share = trained / (trained + frozen)
    return x, share, np.abs(x - plain).max()


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, columns):
        nonlocal at
        got = np.array(data[at:at + rows * columns], dtype=np.float64).reshape(rows, columns)
        at += rows * columns
        return got

    for _ in range(int(data[0])):
        d, L, n = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        layers = []
        for _ in range(L):
            k = int(data[at])
            at += 1
            W = table(d, d)
            b = table(1, d)[0]
            D = table(k, d)
            U = table(d, k)
            layers.append((W, b, D, U))
        outputs, share, drift = through_layers(table(n, d), layers)
        print("%.6f %.6f" % (share, drift))
        for row in np.asarray(outputs).tolist():
            print(" ".join("%.6f" % (v + 0.0) for v in row))


main()
