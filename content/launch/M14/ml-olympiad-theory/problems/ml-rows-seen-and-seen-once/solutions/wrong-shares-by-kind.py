import sys
import numpy as np


def rows_seen(c, w, m):
    if m == 0:
        return 0.0, 0.0
    use = w > 0
    c, w = c[use], w[use]
    p = np.minimum(w / w.sum(), 1 - 1e-12)
    if len(c) == 1 and c[0] == 1:
        return 1.0, float(m == 1)
    miss = np.log1p(-p)
    seen = -np.expm1(m * miss)
    once = m * p * np.exp((m - 1) * miss)
    return (c * seen).sum(), (c * once).sum()


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        g, m = int(data[at]), int(data[at + 1])
        at += 2
        c = np.array(data[at:at + g], dtype=np.float64)
        w = np.array(data[at + g:at + 2 * g], dtype=np.float64)
        at += 2 * g
        seen, once = rows_seen(c, w, m)
        print("%.9e %.9e" % (seen, once))


main()
