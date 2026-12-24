import sys


def lowest_heat(p):
    m = len(p)
    dp = [[0] * m for _ in range(m)]
    for gap in range(2, m):
        for i in range(m - gap):
            j = i + gap
            ends = p[i] * p[j]
            low = 10 ** 18
            for k in range(i + 1, j):
                value = ends * p[k]
                if value < low:
                    if dp[i][k] > value:
                        value = dp[i][k]
                    if dp[k][j] > value:
                        value = dp[k][j]
                    if value < low:
                        low = value
            dp[i][j] = low  # viz: span
    return dp[0][m - 1]


def main():
    data = sys.stdin.read().split()
    print(lowest_heat([int(x) for x in data[1:]]))


main()
