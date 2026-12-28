import sys
import numpy as np


def time_spread(times):
    away = times - times.mean(axis=1, keepdims=True)
    return (away ** 2).mean(axis=1)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        times = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        print(" ".join("%.6f" % v for v in time_spread(times)))


main()
