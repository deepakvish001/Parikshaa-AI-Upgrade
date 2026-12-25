import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    q = [d[1 + i * n:1 + (i + 1) * n] for i in range(n)]
    dp = {(1, 0): (0, 0)}
    for mask in range(1, 1 << n, 2):
        for last in range(n):
            if (mask, last) not in dp:
                continue
            total, worst = dp[(mask, last)]
            for j in range(n):
                if mask >> j & 1:
                    continue
                key = (mask | 1 << j, j)
                value = (total + q[last][j], max(worst, q[last][j]))
                if key not in dp or value < dp[key]:
                    dp[key] = value
    full = (1 << n) - 1
    ends = [(dp[(full, x)][0] + q[x][0], max(dp[(full, x)][1], q[x][0])) for x in range(1, n)]
    print(min(ends)[1])


main()
