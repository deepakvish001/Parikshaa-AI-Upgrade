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
    z = (y - y.mean())[order]
    square = np.cumsum(z ** 2, axis=0)
    var_l = square[:-1] / left - (total / left) ** 2
    var_r = (square[-1] - square[:-1]) / right - (total / right) ** 2
    fall = square[-1] / n - (var_l + var_r) / 2
    allowed = (s[1:] != s[:-1]) & (left >= leaf) & (right >= leaf)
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
