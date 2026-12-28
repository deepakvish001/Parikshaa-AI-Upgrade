import sys
import numpy as np


def lightest_units(W, b, V, p):
    into = (W ** 2).sum(axis=1) + b ** 2
    out = (V ** 2).sum(axis=0)
    return (1 + 1 / p) * (p * out) ** (1 / (p + 1)) * into ** (p / (p + 1))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        d, h, k = (int(x) for x in data[at:at + 3])
        at += 3
        p = np.array(data[at:at + h], dtype=np.int64)
        at += h
        W = np.array(data[at:at + h * d], dtype=np.float64).reshape(h, d)
        at += h * d
        b = np.array(data[at:at + h], dtype=np.float64)
        at += h
        V = np.array(data[at:at + k * h], dtype=np.float64).reshape(k, h)
        at += k * h
        parts = np.asarray(lightest_units(W, b, V, p), dtype=np.float64)
        print("%.9e" % parts.sum())
        print(" ".join("%.9e" % x for x in parts))


main()
