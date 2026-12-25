import sys


def least_effort(a):
    n = len(a)
    cut = max(range(n), key=lambda i: abs(a[i] - a[i - 1]))
    a = a[cut:] + a[:cut]
    pre = [0]
    for x in a:
        pre.append(pre[-1] + x)
    dp = [[0] * n for _ in range(n)]
    for length in range(2, n + 1):
        for i in range(n - length + 1):
            j = i + length - 1
            whole = pre[i] + pre[j + 1]
            dp[i][j] = min(dp[i][k] + dp[k + 1][j] + abs(2 * pre[k + 1] - whole) for k in range(i, j))
    return dp[0][n - 1]


def main():
    data = sys.stdin.read().split()
    print(least_effort([int(x) for x in data[1:]]))


main()
