import sys
import numpy as np


def glide_rates(base, floor, warm, last, steps):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        q, base, floor = int(data[at]), float(data[at + 1]), float(data[at + 2])
        warm, last = int(data[at + 3]), int(data[at + 4])
        at += 5
        steps = np.array(data[at:at + q], dtype=np.int64)
        at += q
        rates = glide_rates(base, floor, warm, last, steps)
        print(" ".join("%.12f" % x for x in rates))


main()
