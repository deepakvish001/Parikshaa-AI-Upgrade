import sys
import numpy as np


def cheapest(qty, price):
    bills = qty @ price
    return bills.shape[1] - bills[:, ::-1].argmin(axis=1), bills.min(axis=1)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(data[0]):
        c, p, s = data[at:at + 3].tolist()
        at += 3
        qty = data[at:at + c * p].reshape(c, p)
        at += c * p
        price = data[at:at + p * s].reshape(p, s)
        at += p * s
        branches, bills = cheapest(qty, price)
        print(*branches.tolist())
        print(*bills.tolist())


main()
