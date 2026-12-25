import sys


def best_profit(n, m, up, w, a):
    # up[i], w[i] for i = 2..n and a[i] for i = 1..n. Return the largest profit.
    k = 2 * m
    dp = [[0, a[i]] + [-10**18] * (k - 1) for i in range(n + 1)]
    for v in range(n, 1, -1):
        below = [x - w[v] * min(j, k - j) for j, x in enumerate(dp[v])]
        dp[v] = None
        p = up[v]
        small, big = sorted((below, dp[p]), key=len)
        joined = [-10**18] * (min(k, len(small) + len(big) - 2) + 1)
        for i, x in enumerate(small):
            joined[i:i + len(big)] = [x + y if x + y > z else z for y, z in zip(big, joined[i:])]
        dp[p] = joined  # viz: merge
    return dp[1][k]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    a = [0] + data[2:2 + n]
    up = [0, 0] + data[2 + n::2]
    w = [0, 0] + data[3 + n::2]
    print(best_profit(n, m, up, w, a))


main()
