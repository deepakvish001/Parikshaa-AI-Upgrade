import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, L, R = data[:3]
    a = data[3:]
    huge = 10**18
    dp = [0] + [huge] * n
    for i in range(1, n + 1):
        for s in (L, R):
            if s <= i and dp[i - s] < huge:
                dp[i] = min(dp[i], dp[i - s] + max(a[i - s:i]))
    print(dp[n] if dp[n] < huge else -1)


main()
