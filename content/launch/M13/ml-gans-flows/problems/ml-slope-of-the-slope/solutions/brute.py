import sys
import math


def bends(u, bend):
    if bend == "tanh":
        z = math.tanh(u)
        return 1 - z * z, -2 * z * (1 - z * z)
    s = 1 / (1 + math.exp(-u)) if u >= 0 else math.exp(u) / (1 + math.exp(u))
    return s, s * (1 - s)


def slope_penalty(real, fake, mix, W, b, a, lam, bend):
    n, d, h = len(real), len(W), len(b)
    total = 0.0
    dW = [[0.0] * h for _ in range(d)]
    db, da = [0.0] * h, [0.0] * h
    for r, q, e in zip(real, fake, mix):
        p = [e * x + (1 - e) * y for x, y in zip(r, q)]
        one, two = [], []
        for j in range(h):
            first, second = bends(sum(p[i] * W[i][j] for i in range(d)) + b[j], bend)
            one.append(first)
            two.append(second)
        g = [sum(W[i][j] * a[j] * one[j] for j in range(h)) for i in range(d)]
        size = math.sqrt(sum(x * x for x in g))
        total += (size - 1) ** 2
        if size == 0:
            continue
        way = [x / size for x in g]
        pull = 2 * (size - 1)
        for j in range(h):
            # moving u_j moves g[i] by W[i][j] a[j] two[j]
            by_u = sum(way[i] * W[i][j] * a[j] * two[j] for i in range(d))
            db[j] += pull * by_u
            da[j] += pull * sum(way[i] * W[i][j] * one[j] for i in range(d))
            for i in range(d):
                dW[i][j] += pull * (way[i] * a[j] * one[j] + by_u * p[i])
    k = lam / n
    return total * k, [[x * k for x in r] for r in dW], [x * k for x in db], [x * k for x in da]


def main():
    data = iter(sys.stdin.read().split())

    def row(k):
        return [float(next(data)) for _ in range(k)]

    for _ in range(int(next(data))):
        n, d, h = int(next(data)), int(next(data)), int(next(data))
        lam, bend = float(next(data)), next(data)
        real = [row(d) for _ in range(n)]
        fake = [row(d) for _ in range(n)]
        mix = row(n)
        W = [row(h) for _ in range(d)]
        b, a = row(h), row(h)
        P, dW, db, da = slope_penalty(real, fake, mix, W, b, a, lam, bend)
        print("%.6f" % P)
        for r in dW + [db, da]:
            print(" ".join("%.6f" % x for x in r))


main()
