import sys
import numpy as np


def ink_amounts(A, b):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        A = np.array(data[at:at + n * n], dtype=np.float64).reshape(n, n)
        at += n * n
        b = np.array(data[at:at + n], dtype=np.float64)
        at += n
        print(" ".join("%.6f" % v for v in ink_amounts(A, b)))


main()
