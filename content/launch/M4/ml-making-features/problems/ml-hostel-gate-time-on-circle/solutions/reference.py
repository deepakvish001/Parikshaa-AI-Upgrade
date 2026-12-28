import sys
import numpy as np


def gate_features(stamps, gate):
    year, month, day, hour, minute = stamps.T
    leap = (year % 4 == 0) & (year % 100 != 0) | (year % 400 == 0)
    start = np.array([0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334])
    before = start[month - 1] + (leap & (month > 2)) + day - 1
    now = hour * 60 + minute
    a = 2 * np.pi * now / 1440
    b = 2 * np.pi * before / np.where(leap, 366, 365)
    apart = np.abs(now - gate)
    gap = np.minimum(apart, 1440 - apart)
    return np.column_stack((np.sin(a), np.cos(a), np.sin(b), np.cos(b), gap))


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, gate = int(data[at]), int(data[at + 1])
        at += 2
        stamps = data[at:at + 5 * n].reshape(n, 5)
        at += 5 * n
        for row in gate_features(stamps, gate):
            print(" ".join("%.6f" % v for v in row))


main()
