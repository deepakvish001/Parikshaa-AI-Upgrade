import sys
import numpy as np


def peeking_report(gains, var, line, percent):
    size = np.abs(np.cumsum(gains, axis=1)) / np.sqrt(np.cumsum(var))
    top = size.max(axis=1)
    runs = len(top)
    allowed = percent * runs // 100
    falling = np.sort(top)[::-1]
    safe = 0.0 if allowed >= runs else falling[allowed]
    return np.mean(top > line), np.mean(size[:, -1] > line), safe


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        r, d, line, percent = int(data[at]), int(data[at + 1]), float(data[at + 2]), int(data[at + 3])
        at += 4
        var = np.array(data[at:at + d], dtype=np.float64)
        at += d
        gains = np.array(data[at:at + r * d], dtype=np.float64).reshape(r, d)
        at += r * d
        print("%.9f %.9f %.9f" % peeking_report(gains, var, line, percent))


main()
