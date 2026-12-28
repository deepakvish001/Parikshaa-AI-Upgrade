import sys
import numpy as np


def line_filter(signal, weights, dilation):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, K, d = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        signal = np.array(data[at:at + n], dtype=np.float64)
        at += n
        weights = np.array(data[at:at + K], dtype=np.float64)
        at += K
        print(" ".join("%.6f" % v for v in line_filter(signal, weights, d)))


main()
