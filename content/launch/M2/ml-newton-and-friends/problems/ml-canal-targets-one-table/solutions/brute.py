import sys
import math


def dot(a, b):
    return math.fsum(u * v for u, v in zip(a, b))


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


def one_place(X, lam, b, tol, rounds):
    d = len(b)

    def times(v):
        out = [lam * u for u in v]
        for row in X:
            h = dot(row, v)
            for i in range(d):
                out[i] += h * row[i]
        return out

    size = math.sqrt(dot(b, b))
    w = [0.0] * d
    if size == 0:
        return w
    basis, images = [], []
    new = b[:]
    for _ in range(rounds):
        for _ in range(3):
            for q in basis:
                h = dot(q, new)
                new = [u - h * v for u, v in zip(new, q)]
        length = math.sqrt(dot(new, new))
        basis.append([u / length for u in new])
        images.append(times(basis[-1]))
        c = solve([[dot(p, q) for q in images] for p in basis], [dot(p, b) for p in basis])
        w = [sum(c[i] * basis[i][a] for i in range(len(c))) for a in range(d)]
        left = [u - v for u, v in zip(b, times(w))]
        if math.sqrt(dot(left, left)) <= tol * size:
            break
        new = images[-1][:]
    return w


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, k = int(data[at]), int(data[at + 1]), int(data[at + 2])
        lam, tol, rounds = float(data[at + 3]), float(data[at + 4]), int(data[at + 5])
        at += 6
        X = [[float(v) for v in data[at + i * d:at + i * d + d]] for i in range(n)]
        at += n * d
        for _ in range(k):
            w = one_place(X, lam, [float(v) for v in data[at:at + d]], tol, rounds)
            at += d
            print(" ".join("%.9f" % v for v in w[:6] + [math.sqrt(dot(w, w))]))


main()
