import sys
import numpy as np


def split_the_load(a, b, sizes, row_speed, col_speed, row_start, col_start, add):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        a, b, q = [int(x) for x in data[at:at + 3]]
        belts = [float(x) for x in data[at + 3:at + 8]]
        at += 8
        sizes = np.array(data[at:at + q], dtype=np.float64)
        at += q
        shares, times = split_the_load(a, b, sizes, *belts)
        print("\n".join("%.9f %.9f" % (x, s) for x, s in zip(shares.tolist(), times.tolist())))


main()
