import sys
import heapq
import numpy as np


def hop_search(notes, floors, start, queries, k, ef):
    return [(0, []) for _ in queries]


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, d, h, q, k, ef, start = (int(x) for x in data[at:at + 7])
        at += 7
        notes = data[at:at + n * d].reshape(n, d)
        at += n * d
        floors = []
        for _ in range(h):
            e = int(data[at])
            pairs = data[at + 1:at + 1 + 2 * e].reshape(e, 2)
            at += 1 + 2 * e
            a = np.concatenate((pairs[:, 0], pairs[:, 1]))
            b = np.concatenate((pairs[:, 1], pairs[:, 0]))
            order = np.lexsort((b, a))
            ends = np.cumsum(np.bincount(a, minlength=n))[:-1]
            floors.append(np.split(b[order], ends))
        queries = data[at:at + q * d].reshape(q, d)
        at += q * d
        for bill, ids in hop_search(notes, floors, start, queries, k, ef):
            print(bill, *ids)


main()
