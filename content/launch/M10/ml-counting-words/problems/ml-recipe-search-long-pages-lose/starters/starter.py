import sys
import numpy as np


def find_pages(words, lens, V, queries, k1, b, top):
    return [(np.zeros(0, dtype=int), np.zeros(0)) for _ in queries]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        N, V, q, top = (int(x) for x in data[at:at + 4])
        k1, b = float(data[at + 4]), float(data[at + 5])
        at += 6
        lists = []
        for _ in range(N + q):
            size = int(data[at])
            lists.append(np.array(data[at + 1:at + 1 + size], dtype=np.int64))
            at += 1 + size
        lens = np.array([len(p) for p in lists[:N]], dtype=np.int64)
        for pages, scores in find_pages(np.concatenate(lists[:N]), lens, V, lists[N:], k1, b, top):
            print(" ".join([str(len(pages))] + ["%d %.6f" % (i, s) for i, s in zip(pages, scores)]))


main()
