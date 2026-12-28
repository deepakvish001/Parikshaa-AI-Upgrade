import sys
import numpy as np


def tied_precision(size, hits):
    R = hits.sum()
    if R == 0:
        return 0.0, 0.0
    g, r = size.astype(float), hits.astype(float)
    start = np.cumsum(size) - size
    group = np.repeat(np.arange(len(size)), size)
    place = np.arange(1, len(group) + 1)
    u = 1.0 / place
    a = (place - 1 - start[group]).astype(float)
    h = (np.cumsum(hits) - hits)[group] + 1.0
    # shares left once one hit, and once two hits, are placed
    p1 = r / g
    m1 = (r - 1) / np.maximum(g - 1, 1)
    q1 = (r - 2) / np.maximum(g - 2, 1)
    m2 = m1 * q1
    q2 = q1 * (r - 3) / np.maximum(g - 3, 1)
    p2 = p1 * m1
    p1, m1, m2, p2, q1, q2 = (z[group] for z in (p1, m1, m2, p2, q1, q2))
    each = p1 * u * (h + a * m1)
    own = p1 * u * u * (h * h + (2 * h + 1) * a * m1 + a * (a - 1) * m2)
    Q = h * q1 + a * q2
    P = h * (h + 1) + (2 * h + 2) * a * q1 + a * (a - 1) * q2 - (a + 2) * Q
    # sums over the earlier places of the same group
    sp = np.concatenate(([0.0], np.cumsum(u * P)))
    sq = np.concatenate(([0.0], np.cumsum(u * Q)))
    first = start[group]
    pairs = 2 * p2 * u * (sp[:-1] - sp[first] + (a + 1) * (sq[:-1] - sq[first]))
    spread = np.add.reduceat(own + pairs, start) - np.add.reduceat(each, start) ** 2
    spread[(hits == 0) | (hits == size)] = 0.0
    var = max(0.0, spread.sum())
    lucky = a < r[group]
    late = a >= (g - r)[group]
    ends = [(np.cumsum(z) * z * u).sum() for z in (lucky, late)]
    return 100 * sum(ends) / 2 / R, 100 * np.sqrt(var) / R


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        G = int(data[at])
        size = data[at + 1:at + 1 + G].copy()
        hits = data[at + 1 + G:at + 1 + 2 * G].copy()
        at += 1 + 2 * G
        print("%.9f %.9f" % tied_precision(size, hits))


main()
