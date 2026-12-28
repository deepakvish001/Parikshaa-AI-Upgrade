import sys
import numpy as np


def sell_or_wait(offers, sacks, days, fee, scrap):
    p = np.sort(offers).astype(np.float64)
    k = len(p)
    above = np.append(np.cumsum(p[::-1])[::-1], 0.0)
    many, sacks = sacks, 1
    count = np.arange(sacks + 1, dtype=np.float64)
    worth = scrap * count
    line = None
    for _ in range(days):
        refuse = worth - fee * count
        line = refuse[1:] - refuse[:-1]
        i = np.searchsorted(p, line)
        worth = refuse
        worth[1:] += (above[i] - line * (k - i)) / k
    return worth[-1] * many, line[-1]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, sacks, days, fee, scrap = (int(x) for x in data[at:at + 5])
        at += 5
        offers = np.array(data[at:at + k], dtype=np.int64)
        at += k
        money, line = sell_or_wait(offers, sacks, days, fee, scrap)
        print("%.6f %.6f" % (money, line))


main()
