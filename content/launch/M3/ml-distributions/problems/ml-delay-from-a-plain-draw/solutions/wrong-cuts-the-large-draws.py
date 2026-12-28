import sys
import numpy as np


def late_minutes(draws, marks, mean):
    delays = -mean * np.log1p(-np.minimum(draws, 0.999))
    late = np.maximum(marks, 0.0)
    chances = -np.expm1(-late / mean)
    return delays, chances


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, mean = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        draws = np.array(data[at:at + n], dtype=np.float64)
        at += n
        marks = np.array(data[at:at + k], dtype=np.float64)
        at += k
        for row in late_minutes(draws, marks, mean):
            print(" ".join("%.9f" % x for x in row))


main()
