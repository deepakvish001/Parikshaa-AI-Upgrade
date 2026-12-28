import sys
import numpy as np


def next_fortnight(sales):
    # TODO: your code here
    return np.zeros(14)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at + 2])
        at += 3
        sales = np.array(data[at:at + n], dtype=np.float64)
        at += n
        print(" ".join("%.3f" % v for v in next_fortnight(sales)))


main()
