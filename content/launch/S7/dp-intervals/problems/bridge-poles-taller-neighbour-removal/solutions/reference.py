import sys


def removal_cost(h):
    n = len(h)
    dp = [[0] * n for _ in range(n)]
    for gap in range(2, n):
        for i in range(n - gap):
            j = i + gap
            wall = max(h[i], h[j])
            dp[i][j] = min(dp[i][k] + dp[k][j] + h[k] * wall for k in range(i + 1, j))  # viz: span
    return dp[0][n - 1]


def main():
    data = sys.stdin.read().split()
    print(removal_cost([int(x) for x in data[1:]]))


main()
