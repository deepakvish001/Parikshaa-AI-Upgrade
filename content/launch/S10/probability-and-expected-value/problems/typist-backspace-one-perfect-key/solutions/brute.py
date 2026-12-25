import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:n + 1]]
    mod = 998244353
    hundred = pow(100, mod - 2, mod)
    out = []
    for j in range(n):
        rows = []
        for have in range(n):
            chance = 100 if have == j else a[have]
            p = chance * hundred % mod
            row = [0] * (n + 1)
            row[have] = (row[have] + 1) % mod
            if have + 1 < n:
                row[have + 1] = (row[have + 1] - p) % mod
            low = max(have - 1, 0)
            row[low] = (row[low] - (1 - p)) % mod
            row[n] = 1
            rows.append(row)
        for col in range(n):
            pivot = next(r for r in range(col, n) if rows[r][col])
            rows[col], rows[pivot] = rows[pivot], rows[col]
            inv = pow(rows[col][col], mod - 2, mod)
            rows[col] = [x * inv % mod for x in rows[col]]
            for r in range(n):
                if r != col and rows[r][col]:
                    f = rows[r][col]
                    rows[r] = [(x - f * y) % mod for x, y in zip(rows[r], rows[col])]
        out.append(rows[0][n])
    print(*out)


main()
