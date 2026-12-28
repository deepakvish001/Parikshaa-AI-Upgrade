import sys
import numpy as np


def split_brands(brand, cost, k):
    return [], 0.0


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        brand = data[at:at + n].copy()
        at += n
        cost = data[at:at + n].copy()
        at += n
        group, fall = split_brands(brand, cost, k)
        print(" ".join(["%.6f" % fall, str(len(group))] + [str(int(b)) for b in group]))


main()
