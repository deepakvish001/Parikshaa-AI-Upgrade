import sys
import numpy as np


def find_notices(queries, notice, version, gone, vectors, k):
    order = np.lexsort((version, notice))
    order = order[gone[order] == 0]
    if len(order) == 0:
        return [[] for _ in queries]
    names = notice[order]
    last = np.append(names[1:] != names[:-1], True)
    board = order[last]
    board = board[gone[board] == 0]
    names = notice[board]
    scores = queries @ vectors[board].T
    top = np.argsort(-scores, axis=1, kind="stable")[:, :k]
    best = np.take_along_axis(scores, top, axis=1)
    return [list(zip(names[t].tolist(), b.tolist())) for t, b in zip(top, best)]


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, d, q, k = (int(x) for x in data[at:at + 4])
        at += 4
        rows = data[at:at + n * (3 + d)].reshape(n, 3 + d)
        at += n * (3 + d)
        queries = data[at:at + q * d].reshape(q, d)
        at += q * d
        for found in find_notices(queries, rows[:, 0], rows[:, 1], rows[:, 2], rows[:, 3:], k):
            print(" ".join("%d %d" % (name, score) for name, score in found) or "none")


main()
