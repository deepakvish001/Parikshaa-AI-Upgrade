import sys
import numpy as np


def split_calls(X, width):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, width = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        labels, value, price = split_calls(X, width)
        print("%.6f %.6f" % (value, price))
        print(" ".join(str(int(v)) for v in labels))


main()
