import sys
import numpy as np


def bending_bill(guess, target, limit):
    miss = guess - target
    size = np.abs(miss)
    limit = limit[0]
    cost = np.where(size <= limit, 0.5 * miss ** 2, limit * (size - 0.5 * limit))
    slope = np.clip(miss, -limit, limit) / len(miss)
    return cost.mean(), slope


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        rows = []
        for _ in range(3):
            rows.append(np.array(data[at:at + n], dtype=np.float64))
            at += n
        mean, slopes = bending_bill(*rows)
        print("%.8f" % mean)
        print(" ".join("%.8f" % v for v in slopes))


main()
