import sys
import math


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
    data = [float(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        mu, s, ell, extra = data[at + 2:at + 6]
        at += 6
        t, y, noise = data[at:at + n], data[at + n:at + 2 * n], data[at + 2 * n:at + 3 * n]
        at += 3 * n
        cov = [[s * math.exp(-(a - b) ** 2 / (2 * ell * ell)) for b in t] for a in t]
        for i in range(n):
            cov[i][i] += noise[i]
        for h in data[at:at + m]:
            share = [s * math.exp(-(a - h) ** 2 / (2 * ell * ell)) for a in t]
            w = solve(cov, share)
            mean = mu + sum(a * (b - mu) for a, b in zip(w, y))
            var = s - sum(a * b for a, b in zip(w, share))
            print("%.8f %.8f %.8f" % (mean, var, var + extra))
        at += m


main()
