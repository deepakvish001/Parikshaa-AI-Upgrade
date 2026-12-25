import sys


def main():
    d = iter(map(int, sys.stdin.read().split()))
    n, q = next(d), next(d)
    rows = [(next(d), next(d), next(d)) for _ in range(n)]
    m = 998244353
    hundred = pow(100, -1, m)
    for _ in range(q):
        x, y = next(d), next(d)
        size = y - 1
        a = [[0] * (size + 1) for _ in range(size)]
        for i in range(size):
            f, s, b = rows[i]
            a[i][i] = (a[i][i] + 1 - s * hundred) % m
            a[i][b - 1] = (a[i][b - 1] - (100 - f - s) * hundred) % m
            if i + 1 < size:
                a[i][i + 1] = (a[i][i + 1] - f * hundred) % m
            a[i][size] = 1
        for c in range(size):
            p = next(r for r in range(c, size) if a[r][c])
            a[c], a[p] = a[p], a[c]
            inv = pow(a[c][c], -1, m)
            a[c] = [v * inv % m for v in a[c]]
            for r in range(size):
                if r != c and a[r][c]:
                    k = a[r][c]
                    a[r] = [(u - k * v) % m for u, v in zip(a[r], a[c])]
        print(a[x - 1][size])


main()
