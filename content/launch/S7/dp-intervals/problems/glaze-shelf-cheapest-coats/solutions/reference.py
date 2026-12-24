import sys


def glaze_cost(s, w):
    n = len(s)
    dp = [[0] * (n + 1) for _ in range(n + 1)]
    # dp[i][j]: cost of pots i .. j-1
    for i in range(n - 1, -1, -1):
        same = []
        for j in range(i, n):
            low = dp[i][j] + w[ord(s[j]) - 97]
            for k in same:
                if s[k] == s[j]:
                    value = dp[i][k + 1] + dp[k + 1][j]
                    if value < low:
                        low = value
            dp[i][j + 1] = low  # viz: pot
            same.append(j)
    return dp[0][n]


def main():
    data = sys.stdin.read().split()
    print(glaze_cost(data[0], [int(x) for x in data[1:]]))


main()
