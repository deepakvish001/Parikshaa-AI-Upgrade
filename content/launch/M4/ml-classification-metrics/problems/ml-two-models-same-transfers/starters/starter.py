import sys
import numpy as np


def compare_models(a, b, fraud):
    return 0.0, 0.0, 0.0, 0.0


def main():
    data = np.array(sys.stdin.buffer.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        k = int(data[at])
        at += 1
        a, b, fraud = data[at:at + 3 * k].reshape(3, k).copy()
        at += 3 * k
        print("%.6f %.6f %.6f %.6f" % tuple(float(x) for x in compare_models(a, b, fraud)))


main()
