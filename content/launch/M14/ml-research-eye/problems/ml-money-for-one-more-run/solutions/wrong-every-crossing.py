import sys
import math


def cdf(z):
    return 0.5 * math.erfc(-z / math.sqrt(2.0))


def pdf(z):
    return math.exp(-0.5 * z * z) / math.sqrt(2.0 * math.pi)


def gain(i, m, A, u, t):
    n = len(m)
    cov = []
    for j in range(n):
        c = sum(x * y for x, y in zip(A[i], A[j]))
        if j == i:
            c += u[i] ** 2
        cov.append(c)
    spread = math.sqrt(cov[i] + t[i] ** 2)
    slope = [c / spread for c in cov]
    cuts = [-40.0, 40.0]
    for j in range(n):
        for k in range(j):
            if abs(slope[j] - slope[k]) > 1e-12:
                z = (m[k] - m[j]) / (slope[j] - slope[k])
                if -40 < z < 40:
                    cuts.append(z)
    cuts.sort()
    total = 0.0
    top = max(m)
    for lo, hi in zip(cuts, cuts[1:]):
        mid = (lo + hi) / 2
        j = max(range(n), key=lambda q: m[q] + slope[q] * mid)
        total += (m[j] - top) * (cdf(hi) - cdf(lo)) + slope[j] * (pdf(lo) - pdf(hi))
    return total


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        m, u, t, price, A = [], [], [], [], []
        for _ in range(n):
            row = [float(x) for x in data[at:at + 4 + d]]
            at += 4 + d
            m.append(row[0])
            u.append(row[1])
            t.append(row[2])
            price.append(row[3])
            A.append(row[4:])
        g = [gain(i, m, A, u, t) for i in range(n)]
        best = 0
        for i in range(n):
            if g[i] / price[i] > g[best] / price[best]:
                best = i
        print(" ".join("%.8f" % x for x in g))
        print("%d %.8f" % (best + 1, 1000 * g[best] / price[best]))


main()
