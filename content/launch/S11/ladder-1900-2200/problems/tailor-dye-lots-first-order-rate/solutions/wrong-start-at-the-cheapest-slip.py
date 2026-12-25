import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, K, F = data[:3]
    m, r = data[3::2], data[4::2]
    pre = [0]
    for x in m:
        pre.append(pre[-1] + x)
    dp = [0] * (n + 1)
    window = deque()
    for i in range(1, n + 1):
        while window and r[window[-1]] >= r[i - 1]:
            window.pop()
        window.append(i - 1)
        while window[0] < i - K:
            window.popleft()
        j = window[0]
        dp[i] = dp[j] + F + r[j] * (pre[i] - pre[j])
        if dp[i - 1] + F + r[i - 1] * m[i - 1] < dp[i]:
            dp[i] = dp[i - 1] + F + r[i - 1] * m[i - 1]
    print(dp[n])


from collections import deque
main()
