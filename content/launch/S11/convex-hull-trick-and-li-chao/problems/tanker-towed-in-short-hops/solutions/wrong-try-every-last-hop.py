import sys


def main():
    d = [int(v) for v in sys.stdin.read().split()]
    n, w = d[0], d[1]
    fee, rate, load = d[2:2 + n], d[2 + n:2 + 2 * n], d[2 + 2 * n:]
    dp = [0] * n
    for i in range(1, n):
        dp[i] = min(dp[j] + fee[j] + rate[j] * load[i] for j in range(max(0, i - w), i))
    print(dp[-1])


main()
