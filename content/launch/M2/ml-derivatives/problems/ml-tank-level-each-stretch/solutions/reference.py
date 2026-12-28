import sys
import numpy as np


def stretch_slopes(times, levels):
    rise = levels[1:] - levels[:-1]
    run = times[1:] - times[:-1]
    return rise / run


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        times = np.array(data[at:at + n], dtype=np.float64)
        at += n
        levels = np.array(data[at:at + n], dtype=np.float64)
        at += n
        slopes = stretch_slopes(times, levels)
        print(" ".join("%.6f" % v for v in slopes))


main()
