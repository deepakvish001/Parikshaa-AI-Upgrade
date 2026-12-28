import sys
import numpy as np


def through_layers(X, layers):
    # TODO: your code here
    return X, 0.0, 0.0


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
        print("%.9f %.9f" % (share, drift))
        for row in np.asarray(outputs).tolist():
            print(" ".join("%.9f" % (v + 0.0) for v in row))


main()
