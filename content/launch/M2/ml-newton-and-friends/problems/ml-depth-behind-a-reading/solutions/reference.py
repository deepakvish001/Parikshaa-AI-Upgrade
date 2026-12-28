import sys
import numpy as np


def depths_for(c, y, lo, hi, x0, steps):
    def value(k, at):
        total = np.full(len(at), k[-1], dtype=np.float64)
        for v in k[-2::-1]:
            total = total * at + v
        return total

    n = len(y)
    dc = c[1:] * np.arange(1, len(c))
    a, b = np.full(n, float(lo)), np.full(n, float(hi))
    x = np.full(n, float(x0))
    halvings = np.zeros(n, dtype=np.int64)
    low_is_negative = value(c, a) - y < 0
    for _ in range(steps):
        e = value(c, x) - y
        live = np.abs(e) > 1e-8
        if not live.any():
            break
        low_side = (e < 0) == low_is_negative
        a = np.where(live & low_side, x, a)
        b = np.where(live & ~low_side, x, b)
        slope = value(dc, x)
        flat = slope == 0
        there = x - e / np.where(flat, 1.0, slope)
        good = ~flat & (there >= a) & (there <= b)
        x = np.where(live, np.where(good, there, (a + b) / 2), x)
        halvings += live & ~good
    return x, halvings


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, steps = int(data[at]), int(data[at + 1]), int(data[at + 2])
        lo, hi, x0 = map(float, data[at + 3:at + 6])
        at += 6
        c = np.array(data[at:at + m + 1], dtype=np.float64)
        at += m + 1
        y = np.array(data[at:at + n], dtype=np.float64)
        at += n
        x, halvings = depths_for(c, y, lo, hi, x0, steps)
        print(" ".join("%.9f" % v for v in x))
        print(" ".join("%d" % v for v in halvings))


main()
