import sys
import numpy as np


def beyond_luck(table):
    return 0.0, 0.0, 0.0


def main():
    data = np.array(sys.stdin.buffer.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        k = int(data[at])
        at += 1
        table = data[at:at + k * k].reshape(k, k).copy()
        at += k * k
        print("%.6f %.6f %.6f" % tuple(float(v) for v in beyond_luck(table)))


main()
