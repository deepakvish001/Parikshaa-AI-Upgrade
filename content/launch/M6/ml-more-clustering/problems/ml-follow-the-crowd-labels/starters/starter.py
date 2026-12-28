import sys
import numpy as np


def market_labels(xy, reach, crowd):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, reach, crowd = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        xy = np.array(data[at:at + 2 * n], dtype=np.int64).reshape(n, 2)
        at += 2 * n
        total, labels = market_labels(xy, reach, crowd)
        print(total)
        print(" ".join(str(int(v)) for v in labels))


main()
