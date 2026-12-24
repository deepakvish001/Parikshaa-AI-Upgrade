import sys


def net_cost(w):
    n = len(w)
    total = [0]
    for x in w:
        total.append(total[-1] + x)
    dp = [[0] * n for _ in range(n)]
    for length in range(2, n + 1):
        for i in range(n - length + 1):
            j = i + length - 1
            split = min(dp[i][k] + dp[k + 1][j] for k in range(i, j))
            dp[i][j] = split + total[j + 1] - total[i]  # viz: block
    return dp[0][n - 1]


def main():
    data = sys.stdin.read().split()
    print(net_cost([int(x) for x in data[1:]]))


main()
