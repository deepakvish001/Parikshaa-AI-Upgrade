import sys
import numpy as np


def zero_to_one(prices):
    low, high = prices.min(), prices.max()
    if high == low:
        return np.zeros(len(prices))
    return (prices - low) / (high - low)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        prices = np.array(data[at + 1:at + 1 + n], dtype=np.float64)
        at += 1 + n
        print(" ".join("%.6f" % v for v in zero_to_one(prices)))


main()
