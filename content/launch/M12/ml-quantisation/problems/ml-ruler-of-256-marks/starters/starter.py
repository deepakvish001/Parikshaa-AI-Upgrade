import sys
import numpy as np


def ruler_codes(x):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        x = np.array(data[at + 1:at + 1 + n], dtype=np.float64)
        at += 1 + n
        scale, zero, codes, back = ruler_codes(x)
        print("%.9f %d" % (scale, zero))
        print(" ".join("%d" % c for c in codes))
        print(" ".join("%.6f" % v for v in back))


main()
