import sys
import math


def terms(t, y, s, v, ell):
    n = len(t)
    a = [[s * math.exp(-(p - q) ** 2 / (2 * ell * ell)) for q in t] + [r] for p, r in zip(t, y)]
    for i in range(n):
        a[i][i] += v
    fit = logs = 0.0
    for i in range(n):
        fit += a[i][n] ** 2 / a[i][i]
        logs += math.log(a[i][i])
        for r in range(i + 1, n):
            f = a[r][i] / a[i][i]
            for j in range(i, n + 1):
                a[r][j] -= f * a[i][j]
    return -fit / 2, -logs / 2, -n * math.log(2 * math.pi) / 2


def main():
    data = [float(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(int(data[0])):
        n, g = int(data[at]), int(data[at + 1])
        s, v = data[at + 2], data[at + 3]
        at += 4
        t, y, lengths = data[at:at + n], data[at + n:at + 2 * n], data[at + 2 * n:at + 2 * n + g]
        at += 2 * n + g
        rows = [terms(t, y, s, v, ell) for ell in lengths]
        top = max(sum(r) for r in rows)
        print("%.8f" % min(ell for ell, r in zip(lengths, rows) if sum(r) > top - 1e-9))
        for r in rows:
            print("%.8f %.8f %.8f %.8f" % (r[0], r[1], r[2], sum(r)))


main()
