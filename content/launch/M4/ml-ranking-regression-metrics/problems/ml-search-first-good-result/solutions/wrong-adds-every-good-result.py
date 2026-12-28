import sys
import numpy as np


def first_good(rel, ks):
    place = rel.argmax(axis=1) + 1
    place[rel.max(axis=1) == 0] = 10**9
    seen = place[:, None] <= ks
    every = np.cumsum(rel / np.arange(1, rel.shape[1] + 1), axis=1)
    gain = every[:, np.minimum(ks, rel.shape[1]) - 1]
    return seen.mean(axis=0), gain.mean(axis=0)


def main():
    data = np.array(sys.stdin.buffer.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        q, m, c = (int(x) for x in data[at:at + 3])
        at += 3
        rel = data[at:at + q * m].reshape(q, m)
        at += q * m
        ks = data[at:at + c]
        at += c
        for pair in zip(*first_good(rel, ks)):
            print("%.6f %.6f" % pair)


main()
