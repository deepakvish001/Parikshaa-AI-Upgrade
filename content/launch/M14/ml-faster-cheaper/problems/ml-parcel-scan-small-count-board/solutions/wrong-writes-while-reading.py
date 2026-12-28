import sys
import numpy as np


def board_counts(ids, amounts, asked, a, b, p, w):
    r = len(a)

    def columns(x):
        return (a[:, None] * x[None, :] + b[:, None]) % p % w

    board = [[0] * w for _ in range(r)]
    for spots, amount in zip(columns(ids).T.tolist(), amounts.tolist()):
        value = min([row[s] for row, s in zip(board, spots)]) + amount
        for row, s in zip(board, spots):
            value = min([o[c] for o, c in zip(board, spots)]) + amount
            if row[s] < value:
                row[s] = value
    table = np.array(board, dtype=np.int64)
    rows = np.arange(r)[:, None]

    def readings(x):
        return table[rows, columns(x)].min(axis=0)

    shops, where = np.unique(ids, return_inverse=True)
    true = np.zeros(len(shops), dtype=np.int64)
    np.add.at(true, where.ravel(), amounts)
    worst = int((readings(shops) - true).max())
    limit = np.e / w * float(amounts.sum())
    return readings(asked), limit, worst


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, q, r, w, p = (int(v) for v in data[at:at + 5])
        at += 5
        parts = []
        for size in (n, n, q, r, r):
            parts.append(data[at:at + size])
            at += size
        got, limit, worst = board_counts(*parts, p, w)
        print(*[int(v) for v in got])
        print("%.6f %d" % (limit, worst))


main()
