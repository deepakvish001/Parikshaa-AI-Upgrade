import sys
import numpy as np


def guess(rows, labels, classes, new_rows):
    mean, spread = rows.mean(axis=0), rows.std(axis=0)
    spread = np.where(spread > 1e-9, spread, 1.0)
    keys, queries = (rows - mean) / spread, (new_rows - mean) / spread
    values = np.eye(classes)[labels]

    def distances(a, b):
        return (a * a).sum(axis=1)[:, None] + (b * b).sum(axis=1)[None, :] - 2 * a @ b.T

    def look_up(gaps, T):
        weights = np.exp((gaps.min(axis=1, keepdims=True) - gaps) / T)
        return (weights @ values).argmax(axis=1)

    among = distances(keys, keys)
    np.fill_diagonal(among, np.inf)
    temperatures = [0.003, 0.01, 0.03, 0.1, 0.3, 1.0]
    right = [(look_up(among, T) == labels).sum() for T in temperatures]
    T = temperatures[int(np.argmax(right))]
    return look_up(distances(queries, keys), T)


def main():
    data = sys.stdin.read().split()
    n, d, classes, m = (int(x) for x in data[:4])
    old = np.array(data[4:4 + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
    new = np.array(data[4 + n * (d + 1):4 + n * (d + 1) + m * d], dtype=np.float64).reshape(m, d)
    out = guess(old[:, :d].copy(), old[:, d].astype(np.int64), classes, new)
    print(*[int(x) for x in (out if out is not None else [])])


main()
