import sys
import math

import numpy as np


def best_setting(kind, x):
    n = len(x)
    mean = float(x.mean())
    if kind == "coin":
        ones = float(x.sum())
        total = 0.0
        if ones > 0:
            total += ones * math.log(mean)
        if ones < n:
            total += (n - ones) * math.log((n - ones) / n)
        return [mean, total]
    if kind == "count":
        if mean == 0:
            return [0.0, 0.0]
        steps = np.arange(1, int(x.max()) + 1)
        log_factorial = np.concatenate(([0.0], np.cumsum(np.log(steps))))
        return [mean, n * mean * math.log(mean) - n * mean - float(log_factorial[x.astype(int)].sum())]
    if kind == "wait":
        return [1 / mean, -n * math.log(mean) - n]
    var = float(np.sum((x - mean) ** 2)) / (n - 1)
    return [mean, var, -0.5 * n * (math.log(2 * math.pi * var) + 1)]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        kind, n = data[at], int(data[at + 1])
        at += 2
        x = np.array(data[at:at + n], dtype=np.float64)
        at += n
        print(" ".join("%.8f" % v for v in best_setting(kind, x)))


main()
