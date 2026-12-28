import sys
import numpy as np


def fair_test_rows(labels, keys, take):
    n = len(labels)
    _, which, size = np.unique(labels, return_inverse=True, return_counts=True)
    counts = take * size // n
    rest = take * size % n
    free = take - int(counts.sum())
    first = np.argsort(-rest, kind="stable")
    counts = (2 * take * size + n) // (2 * n)
    rows = np.lexsort((keys, which))
    start = np.cumsum(size) - size
    place = np.arange(n) - np.repeat(start, size)
    chosen = rows[place < np.repeat(counts, size)]
    return counts, np.sort(chosen)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, take = int(data[at]), int(data[at + 1])
        at += 2
        labels = data[at:at + n]
        at += n
        keys = data[at:at + n]
        at += n
        counts, rows = fair_test_rows(labels, keys, take)
        print(" ".join(map(str, np.asarray(counts).tolist())))
        print(" ".join(map(str, np.asarray(rows).tolist())))


main()
