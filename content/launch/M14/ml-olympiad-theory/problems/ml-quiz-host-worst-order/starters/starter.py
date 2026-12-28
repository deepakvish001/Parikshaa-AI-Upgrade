import sys
import numpy as np


def unavoidable_price(table, price):
    return 0


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        r, n = int(data[at]), int(data[at + 1])
        price = data[at + 2:at + 2 + n].copy()
        at += 2 + n
        table = data[at:at + r * n].reshape(r, n).copy()
        at += r * n
        print(int(unavoidable_price(table, price)))


main()
