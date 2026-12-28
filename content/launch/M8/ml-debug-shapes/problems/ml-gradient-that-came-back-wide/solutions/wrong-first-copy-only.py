import sys
import numpy as np


def fit_back(wide, shape):
    extra = wide.ndim - len(shape)
    axes = tuple(range(extra))
    axes += tuple(extra + i for i, size in enumerate(shape) if size == 1)
    return wide[tuple(slice(0, 1) if i in axes else slice(None) for i in range(wide.ndim))].reshape(shape)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        arrays = []
        for _ in range(3):
            k = int(data[at])
            shape = tuple(int(x) for x in data[at + 1:at + 1 + k])
            at += 1 + k
            size = int(np.prod(shape, dtype=np.int64))
            arrays.append(np.array(data[at:at + size], dtype=np.float64).reshape(shape))
            at += size
        a, b, c = arrays
        y = a * b + c
        G = np.array(data[at:at + y.size], dtype=np.float64).reshape(y.shape)
        at += y.size
        for wide, small in ((G * b, a), (G * a, b), (G, c)):
            grad = np.asarray(fit_back(wide, small.shape))
            print(grad.ndim, *grad.shape, *["%.6f" % v for v in grad.ravel()])


main()
