import sys


def main():
    n, c = map(int, sys.stdin.read().split())
    mod = 998244353
    choose = [[1]]
    for i in range(n):
        row = choose[-1]
        choose.append([1] + [row[j] + row[j + 1] for j in range(i)] + [1])
    # charts[s][r]: charts with s compounds, r of them raw
    charts = [[0] * (n + 1) for _ in range(n + 1)]
    for s in range(1, n + 1):
        charts[s][s] = 1
        for r in range(1, s):
            free = pow(c + 1, r, mod)
            ways = 0
            for j in range(1, s - r + 1):
                ways += charts[s - r][j] * pow(free - 1, j, mod) * pow(free, s - r - j, mod)
            charts[s][r] = ways * choose[s][r] % mod
    print(*charts[n][1:])


main()
