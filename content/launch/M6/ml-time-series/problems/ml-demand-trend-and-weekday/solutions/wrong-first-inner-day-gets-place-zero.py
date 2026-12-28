import sys
import numpy as np


def split_layers(use, period):
    n, h = len(use), period // 2
    total = np.concatenate(([0.0], np.cumsum(use)))
    mean = (total[period:] - total[:-period]) / period
    if period % 2 == 0:
        level = (mean[:-1] + mean[1:]) / 2
    else:
        level = mean
    days = np.arange(h, n - h)
    rest = use[days] - level
    place = (days - h) % period
    rhythm = np.bincount(place, weights=rest, minlength=period) / np.bincount(place, minlength=period)
    rhythm = rhythm - rhythm.mean()
    return level, rhythm, rest - rhythm[place]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, period = int(data[at]), int(data[at + 1])
        at += 2
        use = np.array(data[at:at + n], dtype=np.float64)
        at += n
        for part in split_layers(use, period):
            print(" ".join("%.6f" % v for v in part))


main()
