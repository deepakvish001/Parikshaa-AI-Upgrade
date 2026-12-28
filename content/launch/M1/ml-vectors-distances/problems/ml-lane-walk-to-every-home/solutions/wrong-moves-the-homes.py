import sys
import numpy as np


def lane_walks(shop, homes):
    homes -= shop
    return np.abs(homes).sum(axis=1)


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
        kept = shop.copy(), homes.copy()
        print(" ".join("%.6f" % w for w in lane_walks(shop, homes)))
        if not (np.array_equal(shop, kept[0]) and np.array_equal(homes, kept[1])):
            print("the inputs were changed")


main()
