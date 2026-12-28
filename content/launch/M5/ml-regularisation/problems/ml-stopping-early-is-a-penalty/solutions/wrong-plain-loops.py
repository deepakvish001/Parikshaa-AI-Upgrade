import math
import sys


def directions(C):
    """Strengths and directions of a symmetric table, by turning pairs of columns until nothing is left beside the diagonal."""
    d = len(C)
    V = [[float(i == j) for j in range(d)] for i in range(d)]
    size = sum(v * v for row in C for v in row)
    while sum(C[i][j] ** 2 for i in range(d) for j in range(i)) > 1e-30 * size:
        for p in range(d - 1):
            for q in range(p + 1, d):
                if C[p][q] == 0.0:
                    continue
                r = (C[q][q] - C[p][p]) / (2 * C[p][q])
                t = (1 if r >= 0 else -1) / (abs(r) + math.sqrt(r * r + 1))
                c = 1 / math.sqrt(t * t + 1)
                s = t * c
                for row in C:
                    a, b = row[p], row[q]
                    row[p], row[q] = c * a - s * b, s * a + c * b
                P, Q = C[p], C[q]
                C[p] = [c * a - s * b for a, b in zip(P, Q)]
                C[q] = [s * a + c * b for a, b in zip(P, Q)]
                P, Q = V[p], V[q]
                V[p] = [c * a - s * b for a, b in zip(P, Q)]
                V[q] = [s * a + c * b for a, b in zip(P, Q)]
    return sorted(((C[i][i], V[i]) for i in range(d)), key=lambda e: -e[0])


def stop_early(X, y, step, steps):
    n, d = len(X), len(X[0])
    cols = list(zip(*X))
    C = [[sum(a * b for a, b in zip(u, v)) / n for v in cols] for u in cols]
    pull = [sum(a * b for a, b in zip(u, y)) / n for u in cols]
    found = directions(C)
    w, prices = [0.0] * d, []
    for power, v in found:
        if power <= 1e-9 * found[0][0]:
            break
        inside = 1 - step * power
        log_left = steps * math.log1p(-step * power) if inside > 0 else -math.inf
        left, share = math.exp(log_left), -math.expm1(log_left)
        part = share * sum(a * b for a, b in zip(v, pull)) / power
        for j in range(d):
            w[j] += part * v[j]
        prices.append(power * left / share)
    return w, prices


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, step, steps = int(data[at]), int(data[at + 1]), float(data[at + 2]), int(data[at + 3])
        at += 4
        X = [[float(v) for v in data[at + i * d:at + (i + 1) * d]] for i in range(n)]
        at += n * d
        y = [float(v) for v in data[at:at + n]]
        at += n
        w, prices = stop_early(X, y, step, steps)
        print(" ".join("%.9f" % (v + 0.0) for v in w))
        print(" ".join([str(len(prices))] + ["%.9f" % (v + 0.0) for v in prices]))


main()
