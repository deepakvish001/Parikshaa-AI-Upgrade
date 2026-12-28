import sys
import numpy as np


def name_tunes(train, labels, queries, k):
    return np.zeros(len(queries), dtype=np.int64)


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        _, _, k, per, q = map(int, rows[at].split())
        at += 1
        named = [row.split() for row in rows[at:at + k * per]]
        at += k * per
        labels = np.array([int(row[0]) for row in named])
        train = [np.array(row[1:], dtype=np.float64) for row in named]
        queries = [np.array(row.split(), dtype=np.float64) for row in rows[at:at + q]]
        at += q
        print(*[int(x) for x in name_tunes(train, labels, queries, k)])


main()
