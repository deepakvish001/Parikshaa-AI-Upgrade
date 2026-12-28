import sys
import numpy as np


def closest_pair(ratings, axis):
    R = ratings.astype(np.float64)
    if axis == 1:
        R = R.T
    has = (R > 0).astype(np.float64)
    top = R @ R.T
    left = np.repeat((R * R).sum(axis=1)[:, None], len(R), axis=1)
    bottom = np.sqrt(left * left.T)
    S = np.zeros_like(top)
    np.divide(top, bottom, out=S, where=bottom > 0)
    a, b = np.triu_indices(len(S), 1)
    values = S[a, b]
    first = int(np.argmax(values >= values.max() - 1e-9))
    return S, int(a[first]), int(b[first])


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        users, books, axis = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        ratings = np.array(data[at:at + users * books], dtype=np.int64).reshape(users, books)
        at += users * books
        S, i, j = closest_pair(ratings, axis)
        out.append("%d %d" % (i, j))
        for row in S:
            out.append(" ".join("%.8f" % v for v in row))
    print("\n".join(out))


main()
