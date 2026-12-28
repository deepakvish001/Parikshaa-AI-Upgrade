import sys
import numpy as np


def trace_boat(z, x0, v0, px, pv, q, r):
    n = len(z)
    x, v, a, b, c = x0, v0, px, 0.0, pv
    kept = []
    score = 0.0
    for reading in np.nan_to_num(z).tolist():
        before = (x, v, a, b, c)
        if reading == reading:
            f = a + r
            miss = reading - x
            score -= 0.5 * (np.log(2 * np.pi * f) + miss * miss / f)
            x, v = x + a * miss / f, v + b * miss / f
            a, b, c = a * r / f, b * r / f, c - b * b / f
        kept.append((x, v, a, b, c))
        x, a, b, c = x + v, a + 2 * b + c, b + c, c + q
    where = np.zeros(n)
    sx, sv = kept[-1][0], kept[-1][1]
    where[-1] = sx
    for i in range(n - 2, -1, -1):
        x, v, a, b, c = kept[i]
        pa, pb, pc = a + 2 * b + c, b + c, c + q
        det = pa * pc - pb * pb
        dx, dv = sx - (x + v), sv - v
        ux, uv = (pc * dx - pb * dv) / det, (pa * dv - pb * dx) / det
        sx, sv = x + (a + b) * ux + b * uv, v + (b + c) * ux + c * uv
        where[i] = sx
    return where, score


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        x0, v0, px, pv, q, r = (float(x) for x in data[at + 1:at + 7])
        at += 7
        z = np.array(data[at:at + n], dtype=np.float64)
        at += n
        where, score = trace_boat(z, x0, v0, px, pv, q, r)
        print(" ".join("%.6f" % x for x in where) + " %.6f" % score)


main()
