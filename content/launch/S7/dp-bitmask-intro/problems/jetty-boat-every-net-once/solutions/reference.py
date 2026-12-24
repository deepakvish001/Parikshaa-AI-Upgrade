import sys


def shortest_trip(n, t):
    INF = 10**9
    dp = [[INF] * n for _ in range(1 << n)]
    for i in range(n):
        dp[1 << i][i] = t[0][i + 1]
    for mask in range(1, 1 << n):
        rest = [(j, mask | 1 << j) for j in range(n) if not mask >> j & 1]
        for last in range(n):
            here = dp[mask][last]
            if here == INF:
                continue
            row = t[last + 1]  # viz: stand
            for j, bigger in rest:
                value = here + row[j + 1]
                if value < dp[bigger][j]:
                    dp[bigger][j] = value
    return min(dp[-1])


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    t = [d[1 + i * (n + 1):1 + (i + 1) * (n + 1)] for i in range(n + 1)]
    print(shortest_trip(n, t))


main()
