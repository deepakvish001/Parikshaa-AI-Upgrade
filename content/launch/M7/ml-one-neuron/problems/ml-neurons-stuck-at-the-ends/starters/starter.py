import sys
import numpy as np


def stuck_share(Z, limit):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, limit = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        Z = np.array(data[at:at + n * k], dtype=np.float64).reshape(n, k)
        at += n * k
        share, most = stuck_share(Z, limit)
        print(" ".join("%.6f" % v for v in share))
        print("%d" % most)


main()
