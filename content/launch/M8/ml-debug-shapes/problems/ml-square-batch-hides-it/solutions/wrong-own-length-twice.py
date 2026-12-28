import sys
import numpy as np


def closest_recipe(X):
    n = len(X)
    length = np.sqrt((X * X).sum(axis=1))
    length[length == 0] = 1.0
    table = (X @ X.T) / length[:, None] / length[:, None]
    table = np.round(table, 9)
    np.fill_diagonal(table, -np.inf)
    pick = table.argmax(axis=1)
    return pick, table[np.arange(n), pick]


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    out = []
    for _ in range(data[0]):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        X = data[at:at + n * d].reshape(n, d)
        at += n * d
        pick, cosine = closest_recipe(X)
        for p, c in zip(pick, cosine):
            out.append("%d %.6f" % (p, c))
    print("\n".join(out))


main()
