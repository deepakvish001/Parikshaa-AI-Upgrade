import sys
import numpy as np


def share_the_gap(base, usual, flats):
    f, n = flats.shape
    point, weight = np.polynomial.legendre.leggauss(n // 2 + 1)
    moment = (point + 1.0) / 2.0
    change = flats - usual
    now = usual[None, :, None] + change[:, :, None] * moment
    one = np.ones((f, 1, len(moment)))
    left = np.concatenate([one, np.cumprod(now[:, :-1], axis=1)], axis=1)
    right = np.concatenate([np.cumprod(now[:, :0:-1], axis=1)[:, ::-1], one], axis=1)
    with np.errstate(all="ignore"):
        part = np.log(flats / usual)
        gap = base * (flats.prod(axis=1, keepdims=True) - usual.prod())
        return np.nan_to_num(gap * part / part.sum(axis=1, keepdims=True))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        f, n, base = (int(x) for x in data[at:at + 3])
        at += 3
        rows = np.array(data[at:at + (f + 1) * n], dtype=np.float64).reshape(f + 1, n)
        at += (f + 1) * n
        for row in share_the_gap(base, rows[0], rows[1:]):
            print(" ".join("%.6f" % v for v in row))


main()
