import sys
import numpy as np


def sleep_report(X, W, b, G):
    Z = X @ W + b
    peak = Z.max(axis=0)
    asleep = np.flatnonzero(peak <= 0)
    carries = (X != 0).astype(np.float64)
    open_cells = ((Z > 0) & (G != 0)).astype(np.float64)
    reached = carries.T @ open_cells
    untouched = int((reached == 0).sum())
    return asleep, untouched, -peak[asleep]


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        out = np.array(data[at:at + size], dtype=np.float64).reshape(shape)
        at += size
        return out

    for _ in range(int(data[0])):
        n, d, m = (int(v) for v in data[at:at + 3])
        at += 3
        X, W, b, G = take(n, d), take(d, m), take(m), take(n, m)
        asleep, untouched, gaps = sleep_report(X, W, b, G)
        print(len(asleep), int(untouched))
        print(" ".join(str(int(j)) for j in asleep) or "none")
        print(" ".join("%.6f" % (float(g) + 0.0) for g in gaps) or "none")


main()
