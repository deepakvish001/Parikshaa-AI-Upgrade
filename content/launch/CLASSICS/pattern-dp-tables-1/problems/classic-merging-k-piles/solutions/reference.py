import sys


def least_cost(k, sacks):
    # Return the smallest total cost to get one sack, or -1.
    n = len(sacks)
    if (n - 1) % (k - 1) != 0:
        return -1
    upto = [0] * (n + 1)
    for i in range(n):
        upto[i + 1] = upto[i] + sacks[i]
    dp = [[0] * n for _ in range(n)]
    for size in range(2, n + 1):
        for i in range(n - size + 1):
            j = i + size - 1
            best = 1 << 62
            for m in range(i, j, k - 1):
                cost = dp[i][m] + dp[m + 1][j]  # viz: cut
                if cost < best:
                    best = cost
            if (size - 1) % (k - 1) == 0:
                best += upto[j + 1] - upto[i]
            dp[i][j] = best  # viz: keep
    return dp[0][n - 1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(least_cost(data[1], data[2:]))


main()
