import sys


def main():
    data = sys.stdin.read().split()
    p = [int(x) for x in data[1:]]
    m = len(p)
    dp = [[(0, 0)] * m for _ in range(m)]
    for gap in range(2, m):
        for i in range(m - gap):
            j = i + gap
            options = []
            for k in range(i + 1, j):
                step = p[i] * p[k] * p[j]
                options.append((dp[i][k][0] + dp[k][j][0] + step, max(dp[i][k][1], dp[k][j][1], step)))
            dp[i][j] = min(options)
    print(dp[0][m - 1][1])


main()
