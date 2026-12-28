import sys
import numpy as np


def running_centres(calls, start, batch):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, d, batch = (int(v) for v in data[at:at + 4])
        at += 4
        calls = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        start = np.array(data[at:at + k * d], dtype=np.float64).reshape(k, d)
        at += k * d
        centres, counts = running_centres(calls, start, batch)
        for c, m in zip(centres, counts):
            print(" ".join("%.6f" % v for v in c), int(m))


main()
