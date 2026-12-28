import sys
import numpy as np


def to_tiny(x, E, M):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, E, M = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        x = np.array(data[at:at + n], dtype=np.float64)
        at += n
        values, codes = to_tiny(x, E, M)
        print(" ".join("%.9f" % v for v in values))
        print(" ".join(str(int(c)) for c in codes))


main()
