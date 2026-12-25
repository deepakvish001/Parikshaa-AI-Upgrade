import sys


MOD = 998244353


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    rows = []
    for i in range(n):
        t, a, x, b, y = data[1 + 5 * i : 6 + 5 * i]
        row = [0] * (n + 1)
        row[i] = x + y
        row[n] = t * (x + y)
        if a:
            row[a - 1] -= x
        if b:
            row[b - 1] -= y
        rows.append([v % MOD for v in row])
    for c in range(n):
        at = c
        while rows[at][c] == 0:
            at += 1
        rows[c], rows[at] = rows[at], rows[c]
        inv = pow(rows[c][c], MOD - 2, MOD)
        rows[c] = [v * inv % MOD for v in rows[c]]
        for r in range(n):
            if r != c and rows[r][c]:
                f = rows[r][c]
                rows[r] = [(u - f * v) % MOD for u, v in zip(rows[r], rows[c])]
    print(rows[0][n])


main()
