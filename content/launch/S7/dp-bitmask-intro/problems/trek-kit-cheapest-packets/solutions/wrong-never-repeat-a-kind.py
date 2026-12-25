import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    k, m = d[0], d[1]
    at = 2
    INF = 10**9
    dp = [INF] * (1 << k)
    dp[0] = 0
    for _ in range(m):
        price, c = d[at], d[at + 1]
        kinds = 0
        for x in d[at + 2:at + 2 + c]:
            kinds |= 1 << (x - 1)
        at += 2 + c
        free = ((1 << k) - 1) ^ kinds
        mask = free
        while True:
            if dp[mask] + price < dp[mask | kinds]:
                dp[mask | kinds] = dp[mask] + price
            if mask == 0:
                break
            mask = (mask - 1) & free
    print(dp[-1] if dp[-1] < INF else -1)


main()
