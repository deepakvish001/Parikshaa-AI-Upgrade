import sys
import heapq
import numpy as np


def open_few(notes, books, queries, k):
    return [(0, []) for _ in queries]


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return data[at - size:at].reshape(shape)

    for _ in range(int(data[0])):
        n, m, s, c, q, k = (int(x) for x in take(6))
        books = take(m, c, s)
        notes = take(n, m * s)
        queries = take(q, m * s)
        for opened, best in open_few(notes, books, queries, k):
            print(opened, *[x for pair in best for x in pair])


main()
