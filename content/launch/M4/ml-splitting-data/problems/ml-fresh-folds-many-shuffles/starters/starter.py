import sys
import numpy as np


def score_shuffles(booth, packets, orders, k):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, k, r = (int(x) for x in data[at:at + 3])
        at += 3
        booth = data[at:at + n].copy()
        packets = data[at + n:at + 2 * n].copy()
        at += 2 * n
        orders = data[at:at + r * n].reshape(r, n).copy()
        at += r * n
        scores, mean, spread = score_shuffles(booth, packets, orders, k)
        print(" ".join("%.6f" % s for s in scores))
        print("%.6f %.6f" % (mean, spread))


main()
