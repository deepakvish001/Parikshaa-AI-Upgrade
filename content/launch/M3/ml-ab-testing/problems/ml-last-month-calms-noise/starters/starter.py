import sys
import numpy as np


def calmer_gap(before, now, new_page):
    return 0.0, 0.0, 0.0


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        table = data[at:at + n * (k + 2)].reshape(n, k + 2)
        at += n * (k + 2)
        result = calmer_gap(table[:, 2:].copy(), table[:, 1].copy(), table[:, 0].copy())
        print("%.9f %.9f %.9f" % tuple(float(v) + 0.0 for v in result))


main()
