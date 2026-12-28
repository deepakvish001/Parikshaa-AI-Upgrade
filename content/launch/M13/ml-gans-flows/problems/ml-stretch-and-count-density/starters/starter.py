import sys
import numpy as np


def log_density(X, layers):
    pass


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
