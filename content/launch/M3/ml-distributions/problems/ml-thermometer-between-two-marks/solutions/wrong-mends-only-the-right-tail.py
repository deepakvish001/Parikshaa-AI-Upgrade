import sys
import math
import numpy as np


def between_marks(mean, sd, first, second):
    z = (first - mean) / sd
    other = (second - mean) / sd
    density = np.exp(-z * z / 2) / (sd * math.sqrt(2 * math.pi))
    lo, hi = np.minimum(z, other), np.maximum(z, other)
    left = np.zeros(len(z), dtype=bool)
    lo, hi = np.where(left, -hi, lo), np.where(left, -lo, hi)
    root = math.sqrt(2)
    chance = np.zeros(len(z))
    for i, (a, b) in enumerate(zip((lo / root).tolist(), (hi / root).tolist())):
        if True:
            chance[i] = (math.erfc(a) - math.erfc(b)) / 2
        else:
            chance[i] = (math.erf(b) - math.erf(a)) / 2
    return density, chance


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, mean, sd = int(data[at]), float(data[at + 1]), float(data[at + 2])
        at += 3
        first = np.array(data[at:at + n], dtype=np.float64)
        at += n
        second = np.array(data[at:at + n], dtype=np.float64)
        at += n
        for row in between_marks(mean, sd, first, second):
            print(" ".join("%.9e" % x for x in row))


main()
