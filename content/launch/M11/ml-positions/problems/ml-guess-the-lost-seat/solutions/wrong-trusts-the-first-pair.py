import sys
import numpy as np


def find_seats(x, y, P, base):
    d = x.shape[1]
    a, b, e, f = x[:, 0::2], x[:, 1::2], y[:, 0::2], y[:, 1::2]
    speed = float(base) ** (-np.arange(0, d, 2) / d)
    angle = speed[:, None] * np.arange(P)
    with_cos = a * e + b * f
    with_sin = a * f - b * e
    agree = with_cos @ np.cos(angle) + with_sin @ np.sin(angle)
    seat = (with_cos[:, :1] @ np.cos(angle[:1]) + with_sin[:, :1] @ np.sin(angle[:1])).argmax(axis=1)
    best = agree[np.arange(len(x)), seat]
    miss = (x ** 2).sum(axis=1) + (y ** 2).sum(axis=1) - 2.0 * best
    return seat, miss


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, P, base = [int(x) for x in data[at:at + 4]]
        at += 4
        table = np.array(data[at:at + 2 * n * d], dtype=np.float64).reshape(n, 2 * d)
        at += 2 * n * d
        seat, miss = find_seats(table[:, :d].copy(), table[:, d:].copy(), P, base)
        for s, m in zip(np.asarray(seat).tolist(), np.asarray(miss).tolist()):
            print("%d %.6f" % (s, m))


main()
