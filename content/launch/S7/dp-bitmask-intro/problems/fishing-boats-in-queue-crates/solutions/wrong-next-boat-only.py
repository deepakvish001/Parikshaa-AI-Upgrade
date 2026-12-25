import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k = d[0], d[1]
    w = d[2:2 + n]
    cap = d[2 + n:2 + n + k]
    dp = [(k, 0)] * (1 << n)
    dp[0] = (0, 0)
    for mask in range((1 << n) - 1):
        boat, used = dp[mask]
        if boat == k:
            continue
        for i in range(n):
            if mask >> i & 1:
                continue
            if used + w[i] <= cap[boat]:
                cand = (boat, used + w[i])
            elif boat + 1 < k and w[i] <= cap[boat + 1]:
                cand = (boat + 1, w[i])
            else:
                continue
            if cand < dp[mask | 1 << i]:
                dp[mask | 1 << i] = cand
    print(dp[-1][0] + 1 if dp[-1][0] < k else -1)


main()
