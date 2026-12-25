import sys


MOD = 998244353


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d = data[:2]
    u, v = [0] + data[2::2], [0] + data[3::2]
    after = 0
    out = []
    for m in range(n - 1, d - 1, -1):
        rows = []
        for i in range(m - d + 1, m + 1):
            row = [0] * (d + 1)
            k = i - (m - d + 1)
            total = u[i] + v[i]
            row[k] = total
            row[d] = total
            if k > 0:
                row[k - 1] = -v[i]
            if i < m:
                row[k + 1] = -u[i]
            else:
                row[d] += u[i] * after
            rows.append([x % MOD for x in row])
        for c in range(d):
            at = c
            while rows[at][c] == 0:
                at += 1
            rows[c], rows[at] = rows[at], rows[c]
            inv = pow(rows[c][c], MOD - 2, MOD)
            rows[c] = [x * inv % MOD for x in rows[c]]
            for r in range(d):
                if r != c and rows[r][c]:
                    f = rows[r][c]
                    rows[r] = [(x - f * y) % MOD for x, y in zip(rows[r], rows[c])]
        after = rows[d - 1][d]
        out.append(after)
    print(*reversed(out))


main()
