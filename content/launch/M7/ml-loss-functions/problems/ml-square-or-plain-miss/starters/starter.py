import sys
import numpy as np


def miss_bill(target, guess, weight, kind, how):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, kind, how = int(data[at]), data[at + 1], data[at + 2]
        at += 3
        target = np.array(data[at:at + n], dtype=np.float64)
        at += n
        guess = np.array(data[at:at + n], dtype=np.float64).reshape(n, 1)
        at += n
        weight = np.array(data[at:at + n], dtype=np.float64)
        at += n
        bill = np.asarray(miss_bill(target, guess, weight, kind, how), dtype=np.float64)
        print(" ".join("%.6f" % v for v in bill.reshape(-1)[:n]))


main()
