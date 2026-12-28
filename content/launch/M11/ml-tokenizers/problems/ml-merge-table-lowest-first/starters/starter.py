import sys
import numpy as np


def encode_words(words, table):
    return [w.copy() for w in words]


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        m, w = int(data[at]), int(data[at + 1])
        at += 2
        table = data[at:at + 3 * m].reshape(m, 3).copy()
        at += 3 * m
        words = []
        for _ in range(w):
            size = int(data[at])
            words.append(data[at + 1:at + 1 + size].copy())
            at += 1 + size
        for ids in encode_words(words, table):
            print(*[int(x) for x in ids])


main()
