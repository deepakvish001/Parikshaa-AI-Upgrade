import sys


def main():
    data = sys.stdin.read().split()
    n, k, fee = int(data[0]), int(data[1]), int(data[2])
    a = sorted(int(x) for x in data[3:])
    dp = [0] + [10 ** 30] * n
    for i in range(k, n + 1):
        for j in range(max(0, i - min(2 * k - 1, k + 40)), i - k + 1):
            dp[i] = min(dp[i], dp[j] + fee + (a[i - 1] - a[j]) ** 2)
    print(dp[n])


main()
