import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    take = d[1:1 + n]
    s = [d[1 + n + j * n:1 + n + (j + 1) * n] for j in range(n)]
    dp = {(1 << i, i): take[i] for i in range(n)}
    for mask in range(1, 1 << n):
        for last in range(n):
            if (mask, last) not in dp:
                continue
            for i in range(n):
                if mask >> i & 1:
                    continue
                key = (mask | 1 << i, i)
                value = dp[(mask, last)] + take[i] - s[last][i]
                if key not in dp or value < dp[key]:
                    dp[key] = value
    print(min(dp[((1 << n) - 1, i)] for i in range(n)))


main()
