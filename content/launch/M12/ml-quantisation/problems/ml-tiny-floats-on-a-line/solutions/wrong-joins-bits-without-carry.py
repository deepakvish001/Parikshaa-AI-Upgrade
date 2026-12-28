import sys
import numpy as np


def to_tiny(x, E, M):
    bias = 2 ** (E - 1) - 1
    size = np.abs(x)
    power = np.frexp(size)[1] - 1
    power = np.where(size > 0, np.maximum(power, 1 - bias), 1 - bias)
    step = np.ldexp(1.0, power - M)
    count = np.rint(size / step)
    normal = count >= 2 ** M
    e = np.where(normal, power + bias, 0).astype(np.int64)
    code = (e << M) | np.where(normal, count - 2 ** M, count).astype(np.int64)
    top = 2 ** (E + M) - 1
    largest = (2 - 2.0 ** -M) * 2.0 ** (2 ** E - 1 - bias)
    value = np.where(code > top, largest, count * step)
    code = np.minimum(code, top)
    return np.where(x < 0, -value, value), code + (x < 0) * 2 ** (E + M)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, E, M = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        x = np.array(data[at:at + n], dtype=np.float64)
        at += n
        values, codes = to_tiny(x, E, M)
        print(" ".join("%.9f" % v for v in values))
        print(" ".join(str(int(c)) for c in codes))


main()
