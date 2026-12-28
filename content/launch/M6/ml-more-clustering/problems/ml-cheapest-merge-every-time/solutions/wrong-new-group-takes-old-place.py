import sys
import numpy as np


def cheapest_merges(X):
    n = len(X)
    ids = np.arange(n)
    size = np.ones(n)
    centre = X.astype(np.float64)
    cost = ((centre[:, None, :] - centre[None, :, :]) ** 2).sum(axis=2) / 2
    np.fill_diagonal(cost, np.inf)
    out = []
    for new in range(n, 2 * n - 1):
        m = len(ids)
        spot = m * m - 1 - int(np.argmax(cost.ravel()[::-1] <= cost.min() + 1e-6))
        a, b = sorted(divmod(spot, m))
        both = size[a] + size[b]
        middle = (size[a] * centre[a] + size[b] * centre[b]) / both
        out.append((int(ids[a]), int(ids[b]), float(cost[a, b]), int(both)))
        keep = np.ones(m, dtype=bool)
        keep[[a, b]] = False
        ids = np.append(ids[keep], new)
        size = size[keep]
        centre = centre[keep]
        row = size * both / (size + both) * ((centre - middle) ** 2).sum(axis=1)
        table = np.full((m - 1, m - 1), np.inf)
        table[:-1, :-1] = cost[keep][:, keep]
        table[-1, :-1] = row
        table[:-1, -1] = row
        cost = table
        size = np.append(size, both)
        centre = np.vstack([centre, middle])
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        X = np.array(data[at:at + n * d], dtype=np.int64).reshape(n, d)
        at += n * d
        for a, b, cost, size in cheapest_merges(X):
            print("%d %d %.6f %d" % (a, b, cost, size))


main()
