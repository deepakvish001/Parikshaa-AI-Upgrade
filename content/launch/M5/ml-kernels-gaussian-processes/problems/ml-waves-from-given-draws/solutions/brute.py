import sys
import math


def below(w, kind, g):
    if kind == "square":
        return 0.5 * (1 + math.erf(w / (2 * math.sqrt(g))))
    if kind == "city":
        return 0.5 + math.atan(w / g) / math.pi
    return 0.5 * math.exp(w / g) if w < 0 else 1 - 0.5 * math.exp(-w / g)


def frequency(u, kind, g):
    lo, hi = -400.0 * max(g, 1), 400.0 * max(g, 1)
    for _ in range(80):
        mid = (lo + hi) / 2
        if below(mid, kind, g) < u:
            lo = mid
        else:
            hi = mid
    return (lo + hi) / 2


def solve(a, b):
    n = len(a)
    a = [r[:] + [v] for r, v in zip(a, b)]
    for i in range(n):
        p = max(range(i, n), key=lambda r: abs(a[r][i]))
        a[i], a[p] = a[p], a[i]
        for r in range(i + 1, n):
            f = a[r][i] / a[i][i]
            for j in range(i, n + 1):
                a[r][j] -= f * a[i][j]
    x = [0.0] * n
    for i in range(n - 1, -1, -1):
        x[i] = (a[i][n] - sum(a[i][j] * x[j] for j in range(i + 1, n))) / a[i][i]
    return x


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, d, D = [int(x) for x in data[at:at + 4]]
        kind, g, lam = data[at + 4], float(data[at + 5]), float(data[at + 6])
        at += 7
        X, y, new, W = [], [], [], []
        for _ in range(n):
            X.append([float(x) for x in data[at:at + d]])
            y.append(float(data[at + d]))
            at += d + 1
        for _ in range(m):
            new.append([float(x) for x in data[at:at + d]])
            at += d
        for _ in range(D):
            W.append([frequency(float(x), kind, g) for x in data[at:at + d]])
            at += d

        def near(a, b):
            return sum(math.cos(sum(w * (p - q) for w, p, q in zip(row, a, b))) for row in W) / D

        table = [[near(a, b) for b in X] for a in X]
        for i in range(n):
            table[i][i] += lam
        alpha = solve(table, y)
        for z in new:
            print("%.8f" % sum(a * near(z, x) for a, x in zip(alpha, X)))


main()
