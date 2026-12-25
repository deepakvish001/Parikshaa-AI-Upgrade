import sys


def main():
    d = iter(map(int, sys.stdin.read().split()))
    n, k = next(d), next(d)
    j = [next(d) - 1 for _ in range(k)]
    m = 998244353
    hundred = pow(100, -1, m)
    rows = []
    for i in range(n):
        a, b, h = next(d), next(d), next(d)
        row = [0] * (n + 1)
        row[i] += 1
        row[(i + 1) % n] -= a * hundred
        row[j[h - 1]] -= b * hundred
        row[n] = 1
        rows.append([v % m for v in row])
    for c in range(n):
        p = next(r for r in range(c, n) if rows[r][c])
        rows[c], rows[p] = rows[p], rows[c]
        inv = pow(rows[c][c], -1, m)
        rows[c] = [v * inv % m for v in rows[c]]
        for r in range(n):
            if r != c and rows[r][c]:
                f = rows[r][c]
                rows[r] = [(u - f * v) % m for u, v in zip(rows[r], rows[c])]
    print(*[rows[s][n] for s in j])


main()
