import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, K, F = data[:3]
    m, r = data[3::2], data[4::2]
    dp = [0] * (n + 1)
    for i in range(1, n + 1):
        metres = 0
        best = 10**18
        for j in range(i - 1, max(-1, i - K - 1), -1):
            metres += m[j]
            value = dp[j] + r[j] * metres
            if value < best:
                best = value
        dp[i] = best + F
    print(dp[n])


main()
