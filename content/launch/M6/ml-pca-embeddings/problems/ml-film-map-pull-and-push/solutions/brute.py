import sys
import math


def row_of(dist, sigma):
    low = min(dist)
    e = [math.exp(-(x - low) / (2 * sigma * sigma)) for x in dist]
    s = math.fsum(e)
    return [x / s for x in e]


def width(dist, perplexity):
    lo, hi = math.log(1e-6), math.log(1e8)
    for _ in range(80):
        mid = (lo + hi) / 2
        entropy = -math.fsum(p * math.log(p) for p in row_of(dist, math.exp(mid)) if p > 0)
        if entropy > math.log(perplexity):
            hi = mid
        else:
            lo = mid
    return math.exp((lo + hi) / 2)


def main():
    read = sys.stdin.readline
    for _ in range(int(read())):
        head = read().split()
        n, perplexity = int(head[0]), float(head[2])
        xs = [[float(v) for v in read().split()] for _ in range(n)]
        ys = [[float(v) for v in read().split()] for _ in range(n)]
        sigmas, cond = [], []
        for i in range(n):
            others = [j for j in range(n) if j != i]
            dist = [sum((a - b) ** 2 for a, b in zip(xs[i], xs[j])) for j in others]
            s = width(dist, perplexity)
            sigmas.append(s)
            row = [0.0] * n
            for j, p in zip(others, row_of(dist, s)):
                row[j] = p
            cond.append(row)
        near = [[0.0 if i == j else 1 / (1 + (ys[i][0] - ys[j][0]) ** 2 + (ys[i][1] - ys[j][1]) ** 2) for j in range(n)] for i in range(n)]
        whole = math.fsum(v for row in near for v in row)
        loss, g = 0.0, [[0.0, 0.0] for _ in range(n)]
        for i in range(n):
            for j in range(n):
                if i == j:
                    continue
                p = (cond[i][j] + cond[j][i]) / (2 * n)
                q = near[i][j] / whole
                if p > 0:
                    loss += p * (math.log(p) - math.log(q))
                for c in (0, 1):
                    g[i][c] += 4 * (p - q) * near[i][j] * (ys[i][c] - ys[j][c])
        print("%.6f" % loss)
        for s, (a, b) in zip(sigmas, g):
            print("%.6f %.6f %.6f" % (s, a, b))


main()
