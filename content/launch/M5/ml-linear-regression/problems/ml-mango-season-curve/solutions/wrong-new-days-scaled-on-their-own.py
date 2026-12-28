import sys
import numpy as np


def season_price(days, prices, new_days):
    low, high = days.min(), days.max()
    mid, half = (low + high) / 2, (high - low) / 2
    X = np.vander((days - mid) / half, 4)
    w = np.linalg.lstsq(X, prices, rcond=None)[0]
    low, high = new_days.min(), new_days.max()
    return np.vander((new_days - (low + high) / 2) / ((high - low) / 2), 4) @ w


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, q = int(data[at]), int(data[at + 1])
        at += 2
        days = np.array(data[at:at + n], dtype=np.int64)
        at += n
        prices = np.array(data[at:at + n], dtype=np.float64)
        at += n
        new_days = np.array(data[at:at + q], dtype=np.int64)
        at += q
        answer = np.asarray(season_price(days, prices, new_days), dtype=np.float64).ravel()
        print(" ".join("%.9f" % v for v in answer))


main()
