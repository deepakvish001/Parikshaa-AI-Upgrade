import sys
import numpy as np


def name_heads(maps):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        h, n = int(data[at]), int(data[at + 1])
        at += 2
        maps = data[at:at + h * n * n].reshape(h, n, n) / 1000.0
        at += h * n * n
        for name, e in name_heads(maps) or []:
            print(name, "%.6f" % (e + 0.0))


main()
