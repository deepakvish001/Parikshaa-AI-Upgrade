import sys
import numpy as np


def best_line(x, b, K):
    size = np.abs(x)
    peak = size.max()
    if peak == 0:
        return 1, 0.0, 0.0, 0.0
    top = 2 ** (b - 1) - 1
    n = len(size)
    errors = np.empty(K)

    def misses(j):
        scale = peak * j / K / top
        code = np.rint(size / scale)
        np.minimum(code, top, out=code)
        code *= scale
        code -= size
        return code

    for j in range(1, K + 1):
        miss = misses(j)
        errors[j - 1] = np.abs(miss).mean()
    j = int(np.argmax(errors < errors.min() + 1e-9)) + 1
    errors[j - 1] = (misses(j) ** 2).mean()
    miss = misses(j) ** 2
    cut = float(miss[size > peak * j / K].sum()) / n
    return j, float(errors[j - 1]), cut, float(errors[j - 1]) - cut


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, b, K = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        x = np.array(data[at:at + n], dtype=np.float64)
        at += n
        j, error, cut, rounding = best_line(x, b, K)
        print("%d %.9f %.9f %.9f" % (j, error, cut, abs(rounding)))


main()
