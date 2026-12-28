import sys
import numpy as np


def best_question(x, y, leaf):
    n = len(y)
    if n < 2:
        return -1, 0.0, 0.0
    order = np.argsort(x, axis=0, kind="stable")
    s = np.take_along_axis(x, order, axis=0)
    total = np.cumsum((y - y.mean())[order], axis=0)[:-1]
    left = np.arange(1, n)[:, None]
    right = n - left
    fall = total ** 2 * (1 / left + 1 / right) / n
    allowed = (left >= leaf) & (right >= leaf) & np.ones(s[1:].shape, dtype=bool)
    fall = np.where(allowed, fall, -1.0)
    top = fall.max()
    if top <= 1e-7:
        return -1, 0.0, 0.0
    good = fall >= top - 1e-7
    c = int(np.argmax(good.any(axis=0)))
    i = int(np.argmax(good[:, c]))
    return c, (s[i, c] + s[i + 1, c]) / 2, fall[i, c]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, leaf = (int(z) for z in data[at:at + 3])
        at += 3
        x = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        y = np.array(data[at:at + n], dtype=np.int64)
        at += n
        c, h, fall = best_question(x, y, leaf)
        print("%d %.6f %.6f" % (c, h, fall))


main()
