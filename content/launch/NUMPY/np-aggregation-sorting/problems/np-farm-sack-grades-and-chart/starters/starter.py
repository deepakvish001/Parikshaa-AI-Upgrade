import sys
import numpy as np


def sack_report(weights, limits, w, b):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(data[0]):
        n, m, w, b = data[at:at + 4].tolist()
        weights = data[at + 4:at + 4 + n]
        limits = data[at + 4 + n:at + 4 + n + m]
        at += 4 + n + m
        for line in sack_report(weights, limits, w, b):
            print(*line.tolist())


main()
