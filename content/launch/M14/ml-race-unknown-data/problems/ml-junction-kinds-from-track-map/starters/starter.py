import sys
import numpy as np


def junction_kinds(kinds, tracks, k):
    return np.zeros(len(kinds), dtype=int)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at + 2]), int(data[at + 3])
        at += 5
        kinds = np.array(data[at:at + n], dtype=np.int64)
        m = int(data[at + n])
        at += n + 1
        tracks = np.array(data[at:at + 2 * m], dtype=np.int64).reshape(m, 2)
        at += 2 * m
        got = junction_kinds(kinds, tracks, k)
        print(" ".join(str(int(x)) for x in np.asarray(got)[kinds < 0]))


main()
