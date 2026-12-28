import sys
import math


def dot(a, b):
    return sum(u * v for u, v in zip(a, b))


def solve(m, v):
    n = len(v)
    a = [m[i][:] + [v[i]] for i in range(n)]
    for i in range(n):
        k = max(range(i, n), key=lambda j: abs(a[j][i]))
        a[i], a[k] = a[k], a[i]
        for j in range(i + 1, n):
            f = a[j][i] / a[i][i]
            for c in range(i, n + 1):
                a[j][c] -= f * a[i][c]
    s = [0.0] * n
    for i in range(n - 1, -1, -1):
        s[i] = (a[i][n] - sum(a[i][c] * s[c] for c in range(i + 1, n))) / a[i][i]
    return s


def table(d, pages):
    size = 1.0
    if pages:
        s, y = pages[-1]
        size = dot(s, y) / dot(y, y)
    H = [[size if i == j else 0.0 for j in range(d)] for i in range(d)]
    for s, y in pages:
        sy = dot(s, y)
        V = [[(1.0 if i == j else 0.0) - s[i] * y[j] / sy for j in range(d)] for i in range(d)]
        half = [[sum(V[i][k] * H[k][j] for k in range(d)) for j in range(d)] for i in range(d)]
        H = [[dot(half[i], V[j]) + s[i] * s[j] / sy for j in range(d)] for i in range(d)]
    return H


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        d, m, q = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        pages = []
        for _ in range(q):
            kind = data[at]
            size = 2 * d if kind == "P" else d
            v = [float(u) for u in data[at + 1:at + 1 + size]]
            at += 1 + size
            if kind == "P":
                s, y = v[:d], v[d:]
                if dot(s, y) > 0.1 * math.sqrt(dot(s, s)) * math.sqrt(dot(y, y)):
                    pages = (pages + [(s, y)])[-m:]
                continue
            H = table(d, pages)
            out = [-dot(row, v) for row in H] if kind == "W" else solve(H, v)
            print(" ".join("%.9f" % u for u in out[:6] + [math.sqrt(dot(out, out))]))


main()
