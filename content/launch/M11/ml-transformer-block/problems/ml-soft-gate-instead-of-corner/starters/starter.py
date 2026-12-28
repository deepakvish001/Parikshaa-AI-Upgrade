import sys
import math

import numpy as np


def soft_layer(x, kind, multiple, weights):
    return 0, np.zeros_like(x)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, kind, multiple, size = data[at:at + 5]
        n, d, multiple, size = int(n), int(d), int(multiple), int(size)
        at += 5
        x = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        weights = np.array(data[at:at + size], dtype=np.float64)
        at += size
        h, y = soft_layer(x, kind, multiple, weights)
        print(int(h))
        for row in np.asarray(y):
            print(" ".join("%.6f" % v for v in row))


main()
