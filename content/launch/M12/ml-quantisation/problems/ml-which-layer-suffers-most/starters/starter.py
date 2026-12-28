import sys
import numpy as np


def keep_exact(X, weights, biases, b, m):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        L, n, b, m = (int(v) for v in data[at:at + 4])
        d = [int(v) for v in data[at + 4:at + 5 + L]]
        at += 5 + L
        X = np.array(data[at:at + n * d[0]], dtype=np.float64).reshape(n, d[0])
        at += n * d[0]
        weights, biases = [], []
        for l in range(L):
            size = d[l] * d[l + 1]
            weights.append(np.array(data[at:at + size], dtype=np.float64).reshape(d[l], d[l + 1]))
            at += size
            biases.append(np.array(data[at:at + d[l + 1]], dtype=np.float64))
            at += d[l + 1]
        errors, kept, mix = keep_exact(X, weights, biases, b, m)
        print(" ".join("%.9f" % e for e in errors))
        print(" ".join(str(int(l)) for l in kept) or "none")
        print("%.9f" % mix)


main()
