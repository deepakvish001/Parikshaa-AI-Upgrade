import sys
import numpy as np


def give_seats(old, new):
    values, back, counts = np.unique(old, return_inverse=True, return_counts=True)
    first = np.cumsum(counts) - counts
    place = first + (counts - 1) / 2
    seat = place / (len(old) - 1) if len(old) > 1 else np.array([0.5])
    return seat[back], np.interp(new, values, seat, left=0.0, right=1.0)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        old = np.array(data[at:at + n], dtype=np.int64)
        at += n
        new = np.array(data[at:at + m], dtype=np.int64)
        at += m
        for seats in give_seats(old, new):
            print(" ".join("%.6f" % v for v in seats))


main()
