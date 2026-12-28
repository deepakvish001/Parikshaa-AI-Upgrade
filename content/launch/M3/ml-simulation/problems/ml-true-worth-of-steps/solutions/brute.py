import sys
from fractions import Fraction


def solve(a, b):
    n = len(b)
    rows = [a[i][:] + [b[i]] for i in range(n)]
    for c in range(n):
        p = next(i for i in range(c, n) if rows[i][c] != 0)
        rows[c], rows[p] = rows[p], rows[c]
        head = rows[c][c]
        rows[c] = [v / head for v in rows[c]]
        for i in range(n):
            if i != c and rows[i][c] != 0:
                q = rows[i][c]
                rows[i] = [u - q * v for u, v in zip(rows[i], rows[c])]
    return [row[n] for row in rows]


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        m, k = data[at], data[at + 1]
        at += 2
        f = data[at:at + k]
        at += k
        vs, cs = [], []
        for _ in range(m):
            table = [data[at + i * k:at + (i + 1) * k] for i in range(k)]
            at += k * k
            w = [sum(row) for row in table]
            share = [Fraction(v, sum(w)) for v in w]
            mean = sum(p * v for p, v in zip(share, f))
            g = [v - mean for v in f]
            # steps that do not enter area 0: the trip is still going on
            on = [[Fraction(table[i][j], w[i]) if j != 0 else Fraction(0) for j in range(k)] for i in range(k)]
            a = [[(1 if i == j else 0) - on[i][j] for j in range(k)] for i in range(k)]
            first = solve(a, g)
            rest = [sum(on[i][j] * first[j] for j in range(k)) for i in range(k)]
            second = solve(a, [g[i] * g[i] + 2 * g[i] * rest[i] for i in range(k)])
            v = share[0] * second[0]
            vs.append(v)
            cs.append(v / sum(p * x * x for p, x in zip(share, g)))
        best = next(i for i in range(m) if cs[i] <= min(cs) + Fraction(1, 10 ** 6))
        print(" ".join("%.8f" % float(v) for v in vs))
        print(" ".join("%.8f" % float(v) for v in cs))
        print(best)


main()
