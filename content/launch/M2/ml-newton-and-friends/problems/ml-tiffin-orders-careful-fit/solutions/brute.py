import sys
import math


def miss_at(p, x, y):
    try:
        total = 0.0
        for u, v in zip(x, y):
            e = p[2] + p[0] * math.exp(p[1] * u) - v
            total += e * e
        return total if math.isfinite(total) else None
    except OverflowError:
        return None


def solve3(m, v):
    a = [m[i][:] + [v[i]] for i in range(3)]
    for i in range(3):
        k = max(range(i, 3), key=lambda j: abs(a[j][i]))
        a[i], a[k] = a[k], a[i]
        for j in range(i + 1, 3):
            f = a[j][i] / a[i][i]
            for c in range(i, 4):
                a[j][c] -= f * a[i][c]
    s = [0.0] * 3
    for i in (2, 1, 0):
        s[i] = (a[i][3] - sum(a[i][c] * s[c] for c in range(i + 1, 3))) / a[i][i]
    return s


def careful_fit(x, y, start, damp, tries):
    p = list(start)
    now = miss_at(p, x, y)
    for _ in range(tries):
        m = [[damp if i == j else 0.0 for j in range(3)] for i in range(3)]
        g = [0.0] * 3
        for u, v in zip(x, y):
            e = math.exp(p[1] * u)
            row = (e, p[0] * u * e, 1.0)
            left = p[2] + p[0] * e - v
            for i in range(3):
                g[i] += row[i] * left
                for j in range(3):
                    m[i][j] += row[i] * row[j]
        s = solve3(m, [-v for v in g])
        q = sum(s[i] * (damp * s[i] - g[i]) for i in range(3))
        if q <= 1e-8 * (1 + now):
            break
        there = [p[i] + s[i] for i in range(3)]
        new = miss_at(there, x, y)
        if new is not None and now - new >= 0.1 * q:
            p, now, damp = there, new, max(damp / 3, 0.0001)
        else:
            damp *= 4
    return p, now, damp


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, tries, damp = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        start = [float(v) for v in data[at:at + 3]]
        at += 3
        x = [float(v) for v in data[at:at + n]]
        at += n
        y = [float(v) for v in data[at:at + n]]
        at += n
        p, miss, last = careful_fit(x, y, start, damp, tries)
        print(" ".join("%.9f" % v for v in p + [miss, last]))


main()
