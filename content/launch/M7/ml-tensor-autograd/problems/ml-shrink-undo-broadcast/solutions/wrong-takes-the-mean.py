import sys
import numpy as np


def shrink(slope, shape):
    extra = slope.ndim - len(shape)
    small = slope.sum(axis=tuple(range(extra)))
    ones = tuple(i for i, s in enumerate(shape) if s == 1)
    return small.sum(axis=ones, keepdims=True).reshape(shape) * (small.size * 1.0 / slope.size)


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        big = tuple(int(x) for x in rows[at].split()[1:])
        slope = np.array(rows[at + 1].split(), dtype=np.float64).reshape(big)
        shape = tuple(int(x) for x in rows[at + 2].split()[1:])
        at += 3
        before = slope.copy()
        out = np.asarray(shrink(slope, shape), dtype=np.float64)
        if not np.array_equal(before, slope):
            print("slope was changed")
        print(*((out.ndim,) + out.shape))
        print(" ".join("%.10g" % x for x in out.ravel()))


main()
