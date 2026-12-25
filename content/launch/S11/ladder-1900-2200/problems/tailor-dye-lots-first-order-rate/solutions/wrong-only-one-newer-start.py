import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, K, F = data[:3]
    m, r = data[3::2], data[4::2]
    pre = [0]
    for x in m:
        pre.append(pre[-1] + x)
    dp = [0] * (n + 1)
    keep = 0
    for i in range(1, n + 1):
        def cost(j):
            return dp[j] + F + r[j] * (pre[i] - pre[j])
        if keep < i - K:
            keep = i - K
        if cost(i - 1) <= cost(keep):
            keep = i - 1
        dp[i] = cost(keep)
    print(dp[n])


main()
