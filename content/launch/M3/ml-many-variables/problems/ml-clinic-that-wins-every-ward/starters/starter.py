import sys
import numpy as np


def compare_clinics(seen_a, well_a, seen_b, well_b):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        g = int(data[at])
        at += 1
        parts = [data[at + i * g:at + (i + 1) * g].copy() for i in range(4)]
        at += 4 * g
        print("%.6f %.6f %.6f %.6f %d" % tuple(compare_clinics(*parts)))


main()
