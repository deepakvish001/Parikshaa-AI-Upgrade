import sys
import math


def bell_gap(y):
    two = math.fsum(v * v for v in y) / len(y)
    four = math.fsum(v ** 4 for v in y) / len(y)
    return four / (two * two) - 3


def separate_hums(rows, m):
    n = len(rows)
    ma = math.fsum(r[0] for r in rows) / n
    mb = math.fsum(r[1] for r in rows) / n
    c = [(r[0] - ma, r[1] - mb) for r in rows]
    p = math.fsum(x * x for x, _ in c) / (n - 1)
    q = math.fsum(x * y for x, y in c) / (n - 1)
    r = math.fsum(y * y for _, y in c) / (n - 1)
    s = math.sqrt(p * r - q * q)
    u = math.sqrt(p + r + 2 * s)
    # the root of C is (C + s I) / u and its determinant is s
    m11, m12, m22 = (r + s) / u / s, -q / u / s, (p + s) / u / s
    z = [(x * m11 + y * m12, x * m12 + y * m22) for x, y in c]
    scores = []
    for k in range(m):
        th = math.pi / 2 * k / m
        co, si = math.cos(th), math.sin(th)
        a = [co * x + si * y for x, y in z]
        b = [co * y - si * x for x, y in z]
        scores.append(abs(bell_gap(a)) + abs(bell_gap(b)))
    best = max(scores)
    for k in range(m):
        if scores[k] >= best - 1e-9:
            return z, 90 * k / m, best


def main():
    read = sys.stdin.readline
    for _ in range(int(read())):
        n, m = map(int, read().split())
        rows = [tuple(map(float, read().split())) for _ in range(n)]
        z, angle, score = separate_hums(rows, m)
        print("%.6f %.6f" % (angle, score))
        for row in z:
            print("%.6f %.6f" % row)


main()
