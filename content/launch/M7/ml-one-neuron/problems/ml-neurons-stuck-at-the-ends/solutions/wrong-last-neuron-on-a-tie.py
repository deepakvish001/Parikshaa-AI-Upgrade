import sys
import numpy as np


def stuck_share(Z, limit):
    s = 1.0 / (1.0 + np.exp(-np.abs(Z)))
    slope = s * (1.0 - s)
    share = (slope < limit).mean(axis=0)
    return share, len(share) - 1 - int(np.argmax(share[::-1]))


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
