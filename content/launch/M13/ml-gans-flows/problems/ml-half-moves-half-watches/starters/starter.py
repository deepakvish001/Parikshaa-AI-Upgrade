import sys
import numpy as np


def run_stack(X, Y, layers, cap):
    pass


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
