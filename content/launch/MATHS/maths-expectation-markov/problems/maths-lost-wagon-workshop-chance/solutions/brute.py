import sys


def main():
    from fractions import Fraction
    d = sys.stdin.read().split()
    n = int(d[0])
    t = [int(x) for x in d[1:n + 1]]
    near = [[] for _ in range(n)]
    for i, u in enumerate(d[n + 1:], 1):
        near[i].append(int(u) - 1)
        near[int(u) - 1].append(i)
    a = []
    for v in range(n):
        row = [Fraction(0)] * (n + 1)
        if t[v]:
            row[v] = Fraction(1)
            row[n] = Fraction(int(t[v] == 1))
        else:
            row[v] = Fraction(len(near[v]))
            for u in near[v]:
                row[u] -= 1
        a.append(row)
    for c in range(n):
        p = next(r for r in range(c, n) if a[r][c])
        a[c], a[p] = a[p], a[c]
        a[c] = [x / a[c][c] for x in a[c]]
        for r in range(n):
            if r != c and a[r][c]:
                k = a[r][c]
                a[r] = [x - k * y for x, y in zip(a[r], a[c])]
    m = 998244353
    print(*[a[v][n].numerator * pow(a[v][n].denominator, -1, m) % m for v in range(n)])


main()
