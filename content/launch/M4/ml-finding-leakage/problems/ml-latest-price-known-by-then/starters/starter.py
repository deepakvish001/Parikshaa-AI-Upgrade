import sys
import numpy as np


def known_prices(item, start, typed, price, bill_item, bill_day, default):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, q, default = (int(v) for v in data[at:at + 3])
        at += 3
        rows = data[at:at + 4 * n].reshape(n, 4).copy()
        at += 4 * n
        bills = data[at:at + 2 * q].reshape(q, 2).copy()
        at += 2 * q
        out = known_prices(rows[:, 0], rows[:, 1], rows[:, 2], rows[:, 3], bills[:, 0], bills[:, 1], default)
        print(" ".join("%d" % v for v in out))


main()
