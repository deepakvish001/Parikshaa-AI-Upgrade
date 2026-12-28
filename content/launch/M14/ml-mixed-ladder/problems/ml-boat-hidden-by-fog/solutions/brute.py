import sys
import math


def trace_boat(z, x0, v0, px, pv, q, r):
    n = len(z)

    def cov(i, j):
        return px + i * j * pv + q * sum((i - 1 - k) * (j - 1 - k) for k in range(max(0, min(i, j) - 1)))

    seen = [i for i in range(n) if z[i] == z[i]]
    m = len(seen)
    low = [[0.0] * m for _ in range(m)]
    for a in range(m):
        for b in range(a + 1):
            s = cov(seen[a], seen[b]) + (r if a == b else 0.0)
            s -= sum(low[a][c] * low[b][c] for c in range(b))
            low[a][b] = math.sqrt(s) if a == b else s / low[b][b]
    half = []
    for a in range(m):
        s = z[seen[a]] - x0 - v0 * seen[a] - sum(low[a][c] * half[c] for c in range(a))
        half.append(s / low[a][a])
    score = sum(-0.5 * math.log(2 * math.pi) - math.log(low[a][a]) - 0.5 * half[a] ** 2 for a in range(m))
    full = [0.0] * m
    for a in range(m - 1, -1, -1):
        full[a] = (half[a] - sum(low[c][a] * full[c] for c in range(a + 1, m))) / low[a][a]
    where = [x0 + v0 * i + sum(cov(i, seen[a]) * full[a] for a in range(m)) for i in range(n)]
    return where, score


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        x0, v0, px, pv, q, r = (float(x) for x in data[at + 1:at + 7])
        at += 7
        z = [float(x) for x in data[at:at + n]]
        at += n
        where, score = trace_boat(z, x0, v0, px, pv, q, r)
        print(" ".join("%.6f" % x for x in where) + " %.6f" % score)


main()
