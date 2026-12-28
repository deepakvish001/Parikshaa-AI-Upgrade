import sys
import numpy as np


def name_tunes(train, labels, queries, k):
    def pack(rows):
        size = np.array([len(x) for x in rows])
        table = np.zeros((size.max(), len(rows)))
        for i, x in enumerate(rows):
            table[:len(x), i] = (x - x.mean()) / (x.std() + 1e-9)
        return table, size

    a, a_size = pack(queries)
    b, b_size = pack(train)
    pairs = (len(queries), len(train))
    above = np.full((len(b) + 1,) + pairs, np.inf)
    above[0] = 0.0
    cost = np.zeros(pairs)
    column = np.arange(len(train))
    for i in range(len(a)):
        here = np.full_like(above, np.inf)
        gap = (a[i][None, :, None] - b[:, None, :]) ** 2
        best = np.minimum(above[1:], above[:-1])
        for j in range(len(b)):
            here[j + 1] = gap[j] + np.minimum(best[j], here[j])
        for row in np.flatnonzero(a_size == i + 1):
            cost[row] = here[b_size, row, column]
        above = here
    return labels[np.argmin(cost, axis=1)]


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
