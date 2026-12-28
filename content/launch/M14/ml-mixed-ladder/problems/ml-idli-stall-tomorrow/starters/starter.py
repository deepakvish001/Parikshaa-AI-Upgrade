import sys
import numpy as np


def tomorrow_sale(days, sales, half):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, half = int(data[at]), float(data[at + 1])
        at += 2
        days = np.array(data[at:at + n], dtype=np.float64)
        at += n
        sales = np.array(data[at:at + n], dtype=np.float64)
        at += n
        print("%.6f %.6f %.6f" % tuple(tomorrow_sale(days, sales, half)))


main()
