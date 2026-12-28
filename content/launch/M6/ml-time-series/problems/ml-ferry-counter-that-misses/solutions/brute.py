import sys
import math


def solve(table, right):
    # elimination for a positive definite table; also gives the log of its determinant
    m = len(table)
    a = [row[:] + [r] for row, r in zip(table, right)]
    logdet = 0.0
    for c in range(m):
        logdet += math.log(a[c][c])
        for r in range(c + 1, m):
            f = a[r][c] / a[c][c]
            for j in range(c, m + 1):
                a[r][j] -= f * a[c][j]
    x = [0.0] * m
    for c in range(m - 1, -1, -1):
        x[c] = (a[c][m] - sum(a[c][j] * x[j] for j in range(c + 1, m))) / a[c][c]
    return x, logdet


def follow_counter(readings, level0, trend0, spread, shake, bend, noise):
    def cov(a, b):
        low = min(a, b)
        return spread * (1 + a * b) + shake * low + bend * sum((a - i) * (b - i) for i in range(1, low + 1))

    levels, spreads, fit = [], [], 0.0
    for day in range(len(readings)):
        seen = [d for d in range(day + 1) if readings[d] is not None]
        table = [[cov(a, b) + (noise if a == b else 0.0) for b in seen] for a in seen]
        off = [readings[d] - level0 - d * trend0 for d in seen]
        link = [cov(day, d) for d in seen]
        part, logdet = solve(table, off)
        back, _ = solve(table, link)
        levels.append(level0 + day * trend0 + sum(l * p for l, p in zip(link, part)))
        spreads.append(cov(day, day) - sum(l * p for l, p in zip(link, back)))
        fit = -0.5 * (len(seen) * math.log(2 * math.pi) + logdet + sum(o * p for o, p in zip(off, part)))
    return levels, spreads, fit


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        numbers = [float(v) for v in data[at + 1:at + 7]]
        at += 7
        readings = [None if v == "-" else float(v) for v in data[at:at + n]]
        at += n
        levels, spreads, fit = follow_counter(readings, *numbers)
        print(" ".join("%.7f" % (v + 0.0) for v in levels))
        print(" ".join("%.7f" % abs(v) for v in spreads))
        print("%.7f" % (fit + 0.0))


main()
