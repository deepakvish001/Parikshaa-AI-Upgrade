import sys
import numpy as np


def shape_of(M):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        print(shape_of(data[at:at + n * n].reshape(n, n)))
        at += n * n


main()
