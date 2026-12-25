import sys


def main():
    data = sys.stdin.read().split()
    n, k, fee = int(data[0]), int(data[1]), int(data[2])
    a = sorted(int(x) for x in data[3:])
    dp = [0] + [10 ** 30] * n
    for i in range(k, n + 1):
        x = a[i - 1]
        for j in range(0, i - k + 1):
            v = dp[j] + fee + (x - a[j]) * (x - a[j])
            if v < dp[i]:
                dp[i] = v
    print(dp[n])


main()
