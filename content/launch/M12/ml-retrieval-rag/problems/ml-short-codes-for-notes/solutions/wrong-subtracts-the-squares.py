import sys
import heapq
import numpy as np


def encode(notes, books):
    m, c, s = books.shape
    parts = notes.reshape(len(notes), m, s)
    codes = np.empty((len(notes), m), dtype=np.int64)
    lost = np.zeros(len(notes), dtype=np.int64)
    for j in range(m):
        far = ((parts[:, j, None, :] - books[j]) ** 2).sum(axis=2)
        codes[:, j] = far.argmin(axis=1)
        lost += far.min(axis=1)
    return codes, np.sqrt(lost)


def open_few(notes, books, queries, k):
    m, c, s = books.shape
    codes, gap = encode(notes, books)
    answers = []
    for query in queries:
        table = ((books - query.reshape(m, 1, s)) ** 2).sum(axis=2)
        reach = np.sqrt(table[np.arange(m), codes].sum(axis=1))
        floor = np.round(np.sqrt(np.abs(reach ** 2 - gap ** 2)), 9)
        best, opened = [], 0
        for i in np.argsort(floor, kind="stable").tolist():
            if len(best) == k and floor[i] > (-best[0][0]) ** 0.5 + 1e-9:
                break
            step = notes[i] - query
            opened += 1
            heapq.heappush(best, (-int(step @ step), -i))
            if len(best) > k:
                heapq.heappop(best)
        answers.append((opened, [(-i, -far) for far, i in sorted(best, reverse=True)]))
    return answers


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
