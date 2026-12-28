import sys
import numpy as np


def split_layers(use, period):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, period = int(data[at]), int(data[at + 1])
        at += 2
        use = np.array(data[at:at + n], dtype=np.float64)
        at += n
        for part in split_layers(use, period):
            print(" ".join("%.6f" % v for v in part))


main()
