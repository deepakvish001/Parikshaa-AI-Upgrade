import sys
import numpy as np


def lane_walks(shop, homes):
    return np.sqrt(((homes - shop) ** 2).sum(axis=1))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        shop = np.array(data[at:at + d], dtype=np.float64)
        at += d
        homes = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        print(" ".join("%.6f" % w for w in lane_walks(shop, homes)))


main()
