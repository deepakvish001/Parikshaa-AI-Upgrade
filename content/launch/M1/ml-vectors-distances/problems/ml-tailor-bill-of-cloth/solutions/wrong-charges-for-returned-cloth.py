import sys
import numpy as np


def cloth_bill(metres, rates):
    return float(np.dot(np.abs(metres), rates))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        metres = np.array(data[at:at + n], dtype=np.float64)
        at += n
        rates = np.array(data[at:at + n], dtype=np.float64)
        at += n
        kept = metres.copy(), rates.copy()
        print("%.6f" % cloth_bill(metres, rates))
        if not (np.array_equal(metres, kept[0]) and np.array_equal(rates, kept[1])):
            print("the inputs were changed")


main()
