import sys
import numpy as np


def ask_within(X, y, Q, r):
    X, y = X.tolist(), y.tolist()
    counts, means = [], []
    for q in Q.tolist():
        c = t = 0
        for x, v in zip(X, y):
            if sum((a - b) ** 2 for a, b in zip(x, q)) <= r * r:
                c += 1
                t += v
        counts.append(c)
        means.append(t / c if c else -1.0)
    return counts, means


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, m, d, r = (int(x) for x in data[at:at + 4])
        at += 4
        rows = data[at:at + n * (d + 1)].reshape(n, d + 1)
        at += n * (d + 1)
        Q = data[at:at + m * d].reshape(m, d).copy()
        at += m * d
        count, mean = ask_within(rows[:, :d].copy(), rows[:, d].copy(), Q, r)
        for c, v in zip(count, mean):
            print("%d %.6f" % (c, v))


main()
