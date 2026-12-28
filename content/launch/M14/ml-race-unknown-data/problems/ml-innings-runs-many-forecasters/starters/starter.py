import sys
import numpy as np


def blend_runs(past, runs, new):
    return np.zeros(len(new))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, q, m = (int(x) for x in data[at + 2:at + 5])
        at += 5
        block = np.array(data[at:at + n * (m + 1)], dtype=np.float64).reshape(n, m + 1)
        at += n * (m + 1)
        new = np.array(data[at:at + q * m], dtype=np.float64).reshape(q, m)
        at += q * m
        got = blend_runs(block[:, :m], block[:, m], new)
        print(" ".join("%.3f" % x for x in got))


main()
