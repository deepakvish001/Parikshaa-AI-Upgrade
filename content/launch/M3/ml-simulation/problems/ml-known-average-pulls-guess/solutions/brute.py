import sys
from fractions import Fraction


def solve_any(a, b):
    k = len(b)
    rows = [a[i][:] + [b[i]] for i in range(k)]
    pivots = []
    r = 0
    for c in range(k):
        p = next((i for i in range(r, k) if rows[i][c] != 0), None)
        if p is None:
            continue
        rows[r], rows[p] = rows[p], rows[r]
        head = rows[r][c]
        rows[r] = [v / head for v in rows[r]]
        for i in range(k):
            if i != r and rows[i][c] != 0:
                q = rows[i][c]
                rows[i] = [u - q * v for u, v in zip(rows[i], rows[r])]
        pivots.append(c)
        r += 1
    w = [Fraction(0)] * k
    for i, c in enumerate(pivots):
        w[c] = rows[i][k]
    return w


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        m = [Fraction(v) for v in data[at:at + k]]
        at += k
        y, x = [], []
        for _ in range(n):
            y.append(Fraction(data[at]))
            x.append([Fraction(v) for v in data[at + 1:at + 1 + k]])
            at += k + 1
        my = sum(y) / n
        mx = [sum(row[j] for row in x) / n for j in range(k)]
        g = [[sum((row[a] - mx[a]) * (row[b] - mx[b]) for row in x) for b in range(k)] for a in range(k)]
        h = [sum((row[a] - mx[a]) * (v - my) for row, v in zip(x, y)) for a in range(k)]
        # weights of the form g w are the shortest ones, so solve g g w = h
        gg = [[sum(g[a][c] * g[c][b] for c in range(k)) for b in range(k)] for a in range(k)]
        w = solve_any(gg, h)
        b = [sum(g[a][c] * w[c] for c in range(k)) for a in range(k)]
        z = [v - sum(b[j] * (row[j] - m[j]) for j in range(k)) for row, v in zip(x, y)]
        mz = sum(z) / n
        full = sum((v - my) ** 2 for v in y)
        left = sum((v - mz) ** 2 for v in z) / full if full else Fraction(1)
        print("%.8f %.8f" % (float(mz), float(left)))
        print(" ".join("%.8f" % float(v) for v in b))


main()
