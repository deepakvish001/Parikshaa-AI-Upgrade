import sys
import math


def dot(a, b):
    return sum(u * v for u, v in zip(a, b))


def mul(A, B):
    cols = list(zip(*B))
    return [[dot(row, c) for c in cols] for row in A]


def inverse(M):
    n = len(M)
    a = [[float(v) for v in M[i]] + [1.0 if i == j else 0.0 for j in range(n)] for i in range(n)]
    for i in range(n):
        k = max(range(i, n), key=lambda r: abs(a[r][i]))
        a[i], a[k] = a[k], a[i]
        a[i] = [v / a[i][i] for v in a[i]]
        for r in range(n):
            if r != i:
                f = a[r][i]
                a[r] = [u - f * v for u, v in zip(a[r], a[i])]
    return [row[n:] for row in a]


def new_table(H, s, y):
    d = len(s)
    m = max(range(d), key=lambda i: abs(s[i]))
    basis = [y[:]]
    for j in range(d):
        if j != m:
            u = [0.0] * d
            u[j] = 1.0
            u[m] = -s[j] / s[m]
            basis.append(u)
    G = mul(mul(basis, H), list(zip(*basis)))
    for j in range(d):
        G[0][j] = G[j][0] = 0.0
    G[0][0] = dot(s, y)
    back = inverse(basis)
    return mul(mul(back, G), list(zip(*back)))


def tune_ropes(A, b, x, probe, steps, tol):
    d = len(b)
    H = [[1.0 if i == j else 0.0 for j in range(d)] for i in range(d)]
    for _ in range(steps):
        g = [dot(A[i], x) - b[i] for i in range(d)]
        if math.sqrt(dot(g, g)) <= tol:
            break
        p = [-dot(row, g) for row in H]
        bend = dot(p, [dot(row, p) for row in A])
        good = bend > 1e-9 * dot(p, p)
        a = -dot(g, p) / bend if good else 1.0
        s = [a * v for v in p]
        x = [u + v for u, v in zip(x, s)]
        if good:
            H = new_table(H, s, [dot(row, s) for row in A])
    return x, [dot(row, probe) for row in H]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        d, steps, tol = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        rows = [[float(v) for v in data[at + i * d:at + i * d + d]] for i in range(d + 3)]
        at += (d + 3) * d
        for w in tune_ropes(rows[:d], rows[d], rows[d + 1], rows[d + 2], steps, tol):
            print(" ".join("%.9f" % v for v in w[:6] + [math.sqrt(dot(w, w))]))


main()
