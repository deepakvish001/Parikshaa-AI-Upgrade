import sys


MOD = 998244353


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, b, s = data[:3]
    w = [data[3 + 2 * b * i : 3 + 2 * b * (i + 1)] for i in range(n)]
    shifts = [d for d in range(-b, b + 1) if d]
    out = []
    for trap in range(n):
        rows = []
        for i in range(n):
            row = [0] * (n + 1)
            if i == trap:
                row[i] = 1
            else:
                row[i] = row[n] = sum(w[i])
                for d, weight in zip(shifts, w[i]):
                    if 0 <= i + d < n:
                        row[i + d] -= weight
            rows.append([x % MOD for x in row])
        for c in range(n):
            at = c
            while rows[at][c] == 0:
                at += 1
            rows[c], rows[at] = rows[at], rows[c]
            inv = pow(rows[c][c], MOD - 2, MOD)
            rows[c] = [x * inv % MOD for x in rows[c]]
            for r in range(n):
                if r != c and rows[r][c]:
                    f = rows[r][c]
                    rows[r] = [(x - f * y) % MOD for x, y in zip(rows[r], rows[c])]
        out.append(rows[s - 1][n])
    print(*out)


main()
