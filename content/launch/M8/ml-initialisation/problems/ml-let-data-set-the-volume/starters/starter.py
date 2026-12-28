import sys
import numpy as np


def set_the_volume(X, weights, fresh):
    pass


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
