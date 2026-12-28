import sys
import numpy as np


def set_the_volume(X, weights, fresh):
    knobs = []
    h, f = X, fresh
    for W in weights:
        z, zf = h @ W, f @ W
        mean, spread = z.mean(axis=0), z.std(axis=0)
        s = 1 / np.where(spread < 1e-6, 1.0, spread)
        b = 0.0 - mean * s
        knobs.append((s, b))
        y, last = z * s + b, (zf - zf.mean(axis=0)) / np.where(zf.std(axis=0) < 1e-6, 1.0, zf.std(axis=0))
        h, f = np.maximum(y, 0), np.maximum(last, 0)
    return knobs, last.mean(), last.std()


def main():
    data = sys.stdin.read().split()
    at = 1

    def block(rows, cols):
        nonlocal at
        part = np.array(data[at:at + rows * cols], dtype=np.float64).reshape(rows, cols)
        at += rows * cols
        return part

    for _ in range(int(data[0])):
        n, r, layers = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        sizes = [int(v) for v in data[at:at + layers + 1]]
        at += layers + 1
        X, fresh = block(n, sizes[0]), block(r, sizes[0])
        weights = [block(sizes[i], sizes[i + 1]) for i in range(layers)]
        knobs, mean, spread = set_the_volume(X, weights, fresh)
        for s, b in knobs:
            print(" ".join("%.8f" % v for v in s))
            print(" ".join("%.8f" % v for v in b))
        print("%.8f %.8f" % (mean, spread))


main()
