import sys


def inverse(g):
    k = len(g)
    rows = [list(g[i]) + [1.0 if i == j else 0.0 for j in range(k)] for i in range(k)]
    for c in range(k):
        p = max(range(c, k), key=lambda i: abs(rows[i][c]))
        rows[c], rows[p] = rows[p], rows[c]
        top = rows[c][c]
        rows[c] = [v / top for v in rows[c]]
        for i in range(k):
            if i != c:
                f = rows[i][c]
                rows[i] = [v - f * w for v, w in zip(rows[i], rows[c])]
    return [r[k:] for r in rows]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, k, count = (int(v) for v in data[at:at + 3])
        at += 3
        a = [[float(v) for v in data[at + i * k:at + (i + 1) * k]] for i in range(m)]
        at += m * k
        g = inverse([[sum(r[i] * r[j] for r in a) for j in range(k)] for i in range(k)])
        half = [[sum(r[i] * g[i][j] for i in range(k)) for j in range(k)] for r in a]
        table = [[sum(x * y for x, y in zip(h, r)) for r in a] for h in half]
        print("%.6f" % sum(table[i][i] for i in range(m)))
        for _ in range(count):
            p = [float(v) for v in data[at:at + m]]
            at += m
            print(" ".join("%.6f" % sum(x * y for x, y in zip(row, p)) for row in table))


main()
