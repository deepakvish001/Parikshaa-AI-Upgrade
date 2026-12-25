import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, cap, start, up, down = data[:5]
    loads = [data[5 + 3 * i : 8 + 3 * i] for i in range(k)]

    def cost(x, y):
        return (y - x) * up if y > x else (x - y) * down

    INF = 10**18
    dp = [[INF] * k for _ in range(1 << k)]
    for i, (a, b, w) in enumerate(loads):
        dp[1 << i][i] = cost(start, a) + cost(a, b)
    for mask in range(1 << k):
        for last in range(k):
            if dp[mask][last] < INF:
                for i, (a, b, w) in enumerate(loads):
                    if not mask >> i & 1:
                        v = dp[mask][last] + cost(loads[last][1], a) + cost(a, b)
                        dp[mask | 1 << i][i] = min(dp[mask | 1 << i][i], v)
    print(min(dp[-1]))


main()
