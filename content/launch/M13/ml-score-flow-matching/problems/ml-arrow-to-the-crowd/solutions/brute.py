import sys
import math


def solve_one(cov, rhs):
    d = len(rhs)
    a = [list(cov[i]) + [rhs[i]] for i in range(d)]
    logdet = 0.0
    for c in range(d):
        p = max(range(c, d), key=lambda r: abs(a[r][c]))
        a[c], a[p] = a[p], a[c]
        logdet += math.log(abs(a[c][c]))
        for r in range(d):
            if r != c:
                f = a[r][c] / a[c][c]
                for k in range(c, d + 1):
                    a[r][k] -= f * a[c][k]
    return [a[i][d] / a[i][i] for i in range(d)], logdet


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2

        def row():
            nonlocal at
            at += d
            return [float(v) for v in data[at - d:at]]

        mu = row()
        cov = [row() for _ in range(d)]
        for _ in range(n):
            away = [x - m for x, m in zip(row(), mu)]
            sol, logdet = solve_one(cov, away)
            quad = sum(p * q for p, q in zip(away, sol))
            logp = -0.5 * (d * math.log(2 * math.pi) + logdet + quad)
            print(" ".join("%.6f" % v for v in [logp] + [-v for v in sol]))


main()
