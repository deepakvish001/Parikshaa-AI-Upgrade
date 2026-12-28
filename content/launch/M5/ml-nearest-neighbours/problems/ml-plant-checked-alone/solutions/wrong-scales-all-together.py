import sys
import numpy as np


def scaled(rows, records):
    mean, spread = records.mean(axis=0), records.std(axis=0)
    return np.where(spread > 0, (rows - mean) / np.where(spread > 0, spread, 1.0), 0.0)


def name_plants(X, name, Q):
    both = np.vstack([X, Q])
    A = scaled(X, both)
    B = scaled(Q, both)
    r = np.sqrt(((B[:, None, :] - A[None, :, :]) ** 2).sum(axis=2))
    first = np.argmax(r <= r.min(axis=1, keepdims=True) + 1e-9, axis=1)
    return name[first], r[np.arange(len(Q)), first]


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, d, m = (int(x) for x in data[at:at + 3])
        at += 3
        table = data[at:at + n * (d + 1)].reshape(n, d + 1)
        at += n * (d + 1)
        Q = data[at:at + m * d].reshape(m, d)
        at += m * d
        names, r = name_plants(table[:, :d].copy(), table[:, d].copy(), Q.copy())
        for a, b in zip(names, r):
            print("%d %.6f" % (a, b))


main()
