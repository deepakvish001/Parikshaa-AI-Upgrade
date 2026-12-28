import sys
import numpy as np


def next_word_table(words, lengths, V):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        V, n, q = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        lengths, parts = [], []
        for _ in range(n):
            m = int(data[at])
            lengths.append(m)
            parts.append(data[at + 1:at + 1 + m])
            at += 1 + m
        words = np.concatenate(parts)
        counts, shares = next_word_table(words, np.array(lengths, dtype=np.int64), V)
        for a, b in data[at:at + 2 * q].reshape(q, 2):
            print("%d %.6f" % (counts[a, b], shares[a, b]))
        at += 2 * q


main()
