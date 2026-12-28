import sys
import numpy as np


def best_divisor(values, n):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n = int(data[at]), int(data[at + 1])
        at += 2
        values = np.array(data[at:at + m], dtype=np.float64)
        at += m
        print("%.9f %.9f %.9f %.9f" % tuple(best_divisor(values, n)))


main()
