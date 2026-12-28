import sys
import numpy as np


def sell_or_wait(offers, sacks, days, fee, scrap):
    pass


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
