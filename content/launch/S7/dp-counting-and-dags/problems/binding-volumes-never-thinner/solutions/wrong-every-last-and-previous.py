import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, p = d[0], d[1:]
    mod = 1000000007
    total = [0] * (n + 1)
    for i in range(n):
        total[i + 1] = total[i] + p[i]
    dp = [[0] * (n + 1) for _ in range(n)]
    for i in range(1, n + 1):
        dp[0][i] = 1
    for j in range(1, n):
        for i in range(j + 1, n + 1):
            limit = 2 * total[j] - total[i]
            ways = 0
            for start in range(j):
                if total[start] >= limit:
                    ways += dp[start][j]
            dp[j][i] = ways % mod
    print(sum(dp[j][n] for j in range(n)) % mod)


main()
