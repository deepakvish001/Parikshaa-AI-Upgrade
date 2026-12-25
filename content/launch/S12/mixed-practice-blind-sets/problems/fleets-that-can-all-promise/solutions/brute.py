import sys


def main():
    data = sys.stdin.read().split()
    n, k, low = int(data[0]), int(data[1]), int(data[2])
    a = [int(x) for x in data[3:]]
    for x in sorted(set(a), reverse=True):
        dp = [0] + [-10**9] * n
        for i in range(1, n + 1):
            strong = 0
            for j in range(i - 1, -1, -1):
                strong += a[j] >= x
                length = i - j
                if length >= low and 2 * strong >= length:
                    dp[i] = max(dp[i], dp[j] + 1)
        if dp[n] >= k:
            print(x)
            return
    print(-1)


main()
