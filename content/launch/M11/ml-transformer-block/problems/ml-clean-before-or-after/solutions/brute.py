import sys
import math


def norm(x, g, s, eps):
    out = []
    for v in x:
        mu = math.fsum(v) / len(v)
        var = math.fsum((a - mu) ** 2 for a in v) / len(v)
        out.append([g[i] * (v[i] - mu) / math.sqrt(var + eps) + s[i] for i in range(len(v))])
    return out


def mix(x, M):
    return [[sum(M[i][k] * x[k][j] for k in range(len(x))) for j in range(len(x[0]))] for i in range(len(x))]


def think(x, W1, W2):
    out = []
    for v in x:
        mid = [max(0.0, sum(v[i] * W1[i][j] for i in range(len(v)))) for j in range(len(W2))]
        out.append([sum(mid[j] * W2[j][i] for j in range(len(W2))) for i in range(len(v))])
    return out


def add(a, b):
    return [[p + q for p, q in zip(u, v)] for u, v in zip(a, b)]


def two_orders(x, M, W1, W2, gain, shift, eps, times):
    a = b = x
    for _ in range(times):
        a = norm(add(a, mix(a, M)), gain[0], shift[0], eps)
        a = norm(add(a, think(a, W1, W2)), gain[1], shift[1], eps)
    for _ in range(times):
        b = add(b, mix(norm(b, gain[0], shift[0], eps), M))
        b = add(b, think(norm(b, gain[1], shift[1], eps), W1, W2))
    return a, b


def main():
    lines = iter(sys.stdin.read().split("\n"))

    def table(rows):
        return [[float(v) for v in next(lines).split()] for _ in range(rows)]

    for _ in range(int(next(lines))):
        head = next(lines).split()
        T, d, h, times = map(int, head[:4])
        x, M, W1, W2, gain, shift = table(T), table(T), table(d), table(h), table(2), table(2)
        for part in two_orders(x, M, W1, W2, gain, shift, float(head[4]), times):
            for row in part:
                print(" ".join("%.6f" % v for v in row))


main()
