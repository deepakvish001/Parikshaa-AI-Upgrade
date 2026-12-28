import sys
import numpy as np


def gate_features(stamps, gate):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, gate = int(data[at]), int(data[at + 1])
        at += 2
        stamps = data[at:at + 5 * n].reshape(n, 5)
        at += 5 * n
        for row in gate_features(stamps, gate):
            print(" ".join("%.6f" % v for v in row))


main()
