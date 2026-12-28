import sys
import numpy as np


def layer_shapes(n, d, weights):
    found = []
    coming = d
    for k, (rows, columns) in enumerate(weights):
        if rows != coming:
            return found, k + 1
        found.append((columns, n, columns))
        coming = columns
    return found, 0


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64).tolist()
    at = 1
    for _ in range(data[0]):
        n, d, layers = data[at:at + 3]
        at += 3
        weights = [(data[at + 2 * k], data[at + 2 * k + 1]) for k in range(layers)]
        at += 2 * layers
        found, bad = layer_shapes(n, d, weights)
        for row in found:
            print(*row)
        print(bad)


main()
