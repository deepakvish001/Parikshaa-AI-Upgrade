import sys
import numpy as np


def by_halves(coins):
    half = len(coins) // 2
    if half == 0:
        return coins[0]
    half = len(coins) - half
    return by_halves(coins[:half]) + by_halves(coins[half:])


def three_totals(coins):
    plain = np.cumsum(coins)[-1]
    total = box = np.float32(0)
    for x in coins:
        y = x - box
        new = total + y
        box = (new - total) - y
        total = new
    return plain, total, by_halves(coins)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        coins = np.array(data[at + 1:at + 1 + n], dtype=np.float64).astype(np.float32)
        at += 1 + n
        print(" ".join("%.9g" % (float(v) + 0.0) for v in three_totals(coins)))


main()
