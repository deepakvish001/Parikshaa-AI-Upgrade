import sys
import math


def product(A, B):
    return [[sum(a * B[k][j] for k, a in enumerate(row)) for j in range(len(B[0]))] for row in A]


def inverse(A):
    d = len(A)
    M = [list(row) + [1.0 if i == j else 0.0 for j in range(d)] for i, row in enumerate(A)]
    for p in range(d):
        best = max(range(p, d), key=lambda i: abs(M[i][p]))
        M[p], M[best] = M[best], M[p]
        M[p] = [v / M[p][p] for v in M[p]]
        for i in range(d):
            if i != p:
                M[i] = [v - M[i][p] * w for v, w in zip(M[i], M[p])]
    return [row[d:] for row in M]


def roots(S, level):
    # Y goes to the square root of S + level^2 I, Z to the inverse of that root
    d = len(S)
    Y = [[S[i][j] + (level * level if i == j else 0.0) for j in range(d)] for i in range(d)]
    Z = [[1.0 if i == j else 0.0 for j in range(d)] for i in range(d)]
    for _ in range(40):
        Yi, Zi = inverse(Y), inverse(Z)
        Y = [[(a + b) / 2 for a, b in zip(r, s)] for r, s in zip(Y, Zi)]
        Z = [[(a + b) / 2 for a, b in zip(r, s)] for r, s in zip(Z, Yi)]
    return Y, Z


def guess(p, s, eps, a, W, b):
    d = len(p)
    keep = a * a / ((s - eps) ** 2 + a * a)
    add = a * (s - eps) / math.sqrt(a * a + s * s)
    return [keep * p[j] + add * math.tanh(sum(p[i] * W[i][j] for i in range(d)) + b[j]) for j in range(d)]


def main():
    lines = [[float(v) for v in s.split()] for s in sys.stdin.read().split("\n") if s.strip()]
    at = 1
    for _ in range(int(lines[0][0])):
        n, d, m = (int(v) for v in lines[at][:3])
        eps, a = lines[at][3:]
        levels, mu = lines[at + 1], lines[at + 2]
        at += 3
        S, X, W = lines[at:at + d], lines[at + d:at + d + n], lines[at + d + n:at + 2 * d + n]
        b = lines[at + 2 * d + n]
        at += 2 * d + n + 1
        noise = lines[at:at + (m - 1) * n]
        at += (m - 1) * n
        table = {s: roots(S, s) for s in levels + [eps]}

        def flow(p, s, to):
            off = [[v - w] for v, w in zip(p, mu)]
            off = product(table[to][0], product(table[s][1], off))
            return [w + v[0] for v, w in zip(off, mu)]

        homes, finals, worst = [], [], 0.0
        for k in range(n):
            q = flow(X[k], levels[0], eps)
            homes.append(q)
            for i in range(1, m):
                lift = math.sqrt(levels[i] ** 2 - eps ** 2)
                q = flow([v + lift * z for v, z in zip(q, noise[(i - 1) * n + k])], levels[i], eps)
            finals.append(q)
            tries = [guess(flow(X[k], levels[0], s), s, eps, a, W, b) for s in levels + [eps]]
            for i in range(m + 1):
                for j in range(i):
                    worst = max(worst, math.dist(tries[i], tries[j]))
        for q in homes + finals:
            print(" ".join("%.6f" % v for v in q))
        print("%.6f" % worst)


main()
