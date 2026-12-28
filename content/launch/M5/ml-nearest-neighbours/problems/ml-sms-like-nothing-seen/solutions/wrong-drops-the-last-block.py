import sys
import numpy as np


def ask_within(X, y, Q, r):
    m, size = len(Q), 256
    A, B = X.astype(np.float32), Q.astype(np.float32)
    a2, b2 = (A * A).sum(axis=1), (B * B).sum(axis=1)
    say = y.astype(np.float32)
    count, total = np.zeros(m), np.zeros(m)
    size = 4 if m < size else size
    for lo in range(0, m - size + 1, size):
        hi = lo + size
        d2 = b2[lo:hi, None] + a2 - 2 * (B[lo:hi] @ A.T)
        inside = (d2 <= r * r).astype(np.float32)
        count[lo:hi] = inside.sum(axis=1)
        total[lo:hi] = inside @ say
    mean = np.where(count > 0, total / np.maximum(count, 1), -1.0)
    return count, mean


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
