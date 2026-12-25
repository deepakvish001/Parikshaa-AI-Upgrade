import sys


def count_orders(n, can):
    dp = [0] * (1 << n)
    dp[0] = 1
    fits = [[p for p in range(n) if can[p][j] == "1"] for j in range(n)]
    for mask in range((1 << n) - 1):
        ways = dp[mask] % 1000000007
        if not ways:
            continue
        for p in fits[bin(mask).count("1")]:
            if not mask >> p & 1:
                dp[mask | 1 << p] += ways  # viz: place
    return dp[-1] % 1000000007


def main():
    data = sys.stdin.read().split()
    print(count_orders(int(data[0]), data[1:]))


main()
