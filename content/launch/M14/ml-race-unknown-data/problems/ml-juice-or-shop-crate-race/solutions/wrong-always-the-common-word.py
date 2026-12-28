import sys
import numpy as np


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, m = (int(v) for v in data[at + 2:at + 5])
        at += 5
        table = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1) + m * d
        print(" ".join([str(int(table[:, d].mean() >= 0.5))] * m))


main()
