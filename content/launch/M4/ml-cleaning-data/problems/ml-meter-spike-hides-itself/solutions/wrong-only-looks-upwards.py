import sys
import numpy as np


def two_alarms(readings, limit):
    far = np.abs(readings - readings.mean())
    sigma = readings.std()
    by_mean = far / sigma > limit if sigma > 0 else np.zeros(len(readings), dtype=bool)
    off = np.abs(readings - np.median(readings))
    d = np.median(off)
    up = readings - np.median(readings)
    by_median = 0.6745 * up / d > limit if d > 0 else up > 0
    return by_mean, by_median


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, limit = int(data[at]), float(data[at + 1])
        at += 2
        readings = np.array(data[at:at + n], dtype=np.int64)
        at += n
        for marks in two_alarms(readings, limit):
            print(" ".join(map(str, np.asarray(marks).astype(int).tolist())))


main()
