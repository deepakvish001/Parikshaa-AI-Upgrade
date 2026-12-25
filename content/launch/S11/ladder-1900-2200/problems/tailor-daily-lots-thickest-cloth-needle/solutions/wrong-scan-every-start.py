import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, L, R = data[:3]
    a = data[3:]
    huge = 10**18
    dp = [0] + [huge] * n
    for i in range(1, n + 1):
        top = 0
        for j in range(i - 1, max(-1, i - R - 1), -1):
            if a[j] > top:
                top = a[j]
            if i - j >= L and dp[j] + top < dp[i]:
                dp[i] = dp[j] + top
    print(dp[n] if dp[n] < huge else -1)


main()
