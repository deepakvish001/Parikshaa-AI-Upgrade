import sys
import numpy as np


def six_chances(n, p, k):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, p, m = int(data[at]), float(data[at + 1]), int(data[at + 2])
        at += 3
        k = np.array(data[at:at + m], dtype=np.int64)
        at += m
        exact, at_least = six_chances(n, p, k)
        for e, a in zip(exact, at_least):
            print("%.6f %.6f" % (e, a))


main()
