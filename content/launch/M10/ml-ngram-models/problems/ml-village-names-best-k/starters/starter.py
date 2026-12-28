import sys
import numpy as np


def best_k(train, dev, ks):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, d, q = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        train = data[at:at + m]
        at += m
        dev = data[at:at + d]
        at += d
        ks = np.array(data[at:at + q], dtype=np.float64)
        at += q
        k, scores = best_k(train, dev, ks)
        print("%.6f" % k)
        print(" ".join("%.6f" % s for s in scores))


main()
