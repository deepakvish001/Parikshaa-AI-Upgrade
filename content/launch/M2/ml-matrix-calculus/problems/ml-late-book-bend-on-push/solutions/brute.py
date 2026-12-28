import sys
import math


def share(m):
    if m >= 0:
        return 1.0 / (1.0 + math.exp(-min(m, 700.0)))
    e = math.exp(max(m, -700.0))
    return e / (1.0 + e)


def loss_slope_bend(X, y, c, w, V, lam):
    d, total = len(w), sum(c)
    loss = lam / 2 * sum(a * a for a in w)
    slope = [lam * a for a in w]
    table = [[lam if i == j else 0.0 for j in range(d)] for i in range(d)]
    for x, lab, times in zip(X, y, c):
        score = sum(a * b for a, b in zip(x, w))
        late = share(score)
        target = 1 if lab == 1 else 0
        gap = -score if lab == 1 else score
        loss += times / total * (gap + math.log1p(math.exp(-min(gap, 700.0))) if gap > 0 else math.log1p(math.exp(max(gap, -700.0))))
        for i in range(d):
            slope[i] += times / total * (late - target) * x[i]
            for j in range(d):
                table[i][j] += times / total * late * share(-score) * x[i] * x[j]
    bend = [[sum(table[i][j] * v[j] for j in range(d)) for i in range(d)] for v in V]
    return loss, slope, bend


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = [[float(v) for v in data[at + r * cols:at + (r + 1) * cols]] for r in range(rows)]
        at += rows * cols
        return out
    for _ in range(int(data[0])):
        n, d, k = (int(v) for v in data[at:at + 3])
        lam = float(data[at + 3])
        at += 5
        y, c, w = table(1, n)[0], table(1, n)[0], table(1, d)[0]
        X = table(n, d)
        loss, slope, bend = loss_slope_bend(X, y, c, w, table(k, d), lam)
        print("%.9f" % loss)
        for row in [slope] + bend:
            print(" ".join("%.9f" % v for v in row))


main()
