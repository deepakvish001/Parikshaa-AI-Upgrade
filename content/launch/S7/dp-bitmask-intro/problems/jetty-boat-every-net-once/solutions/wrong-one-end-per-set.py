import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    t = [d[1 + i * (n + 1):1 + (i + 1) * (n + 1)] for i in range(n + 1)]
    dp = [(10**9, 0)] * (1 << n)
    dp[0] = (0, 0)
    for mask in range((1 << n) - 1):
        here, last = dp[mask]
        for j in range(n):
            if not mask >> j & 1:
                cand = (here + t[last][j + 1], j + 1)
                if cand[0] < dp[mask | 1 << j][0]:
                    dp[mask | 1 << j] = cand
    print(dp[-1][0])


main()
