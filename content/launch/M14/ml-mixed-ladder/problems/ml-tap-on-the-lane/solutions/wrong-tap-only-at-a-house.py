import sys
import numpy as np


def tap_spot(b, w, a, c):
    order = np.argsort(b, kind="stable")
    s, v = b[order], w[order]
    total = v.sum()
    pull = 2 * np.cumsum(v) - total
    rising = pull + c * (s - a) >= 0
    i = int(np.argmax(rising)) if rising.any() else len(s)
    before = pull[i - 1] if i > 0 else -total
    x = a - before / c
    if i < len(s):
        x = min(x, s[i])
    u = np.unique(b)
    costs = np.array([(w * np.abs(p - b)).sum() for p in u]) + c * (u - a) ** 2 / 2
    k = int(np.argmin(costs))
    return u[k], costs[k]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, a, c = int(data[at]), float(data[at + 1]), float(data[at + 2])
        at += 3
        b = np.array(data[at:at + n], dtype=np.float64)
        at += n
        w = np.array(data[at:at + n], dtype=np.float64)
        at += n
        x, cost = tap_spot(b, w, a, c)
        print("%.6f %.6f" % (x, cost))


main()
