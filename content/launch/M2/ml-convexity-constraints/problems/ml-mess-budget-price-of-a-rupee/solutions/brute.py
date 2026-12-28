import sys
from fractions import Fraction


def solve(rows):
    size = len(rows)
    for k in range(size):
        p = next(i for i in range(k, size) if rows[i][k] != 0)
        rows[k], rows[p] = rows[p], rows[k]
        rows[k] = [v / rows[k][k] for v in rows[k]]
        for i in range(size):
            if i != k and rows[i][k] != 0:
                f = rows[i][k]
                rows[i] = [u - f * v for u, v in zip(rows[i], rows[k])]
    return [row[-1] for row in rows]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, budget = int(data[at]), Fraction(data[at + 1])
        at += 2
        nums = [Fraction(v) for v in data[at:at + 3 * n]]
        at += 3 * n
        a, c, w = nums[:n], nums[n:2 * n], nums[2 * n:]
        rows = []
        for i in range(n):
            row = [Fraction(0)] * (n + 2)
            row[i] = 2 * w[i]
            row[n] = -c[i]
            row[n + 1] = 2 * w[i] * a[i]
            rows.append(row)
        rows.append(c + [Fraction(0), budget])
        found = solve(rows)
        x, price = found[:n], found[n]
        print(" ".join("%.9f" % float(v) for v in x))
        print("%.9f %.9f" % (float(price), float(sum(p * (u - v) ** 2 for p, u, v in zip(w, x, a)))))


main()
