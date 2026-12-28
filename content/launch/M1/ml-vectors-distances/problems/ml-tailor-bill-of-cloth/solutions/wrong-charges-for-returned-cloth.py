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
        print("%.6f" % cloth_bill(metres, rates))


main()
