import sys


def count_splits(p):
    # p[i] is the pages of chapter i. Return the splits with non-decreasing volume sizes mod 1000000007.
    mod = 1000000007
    n = len(p)
    total = [0] * (n + 1)
    for i in range(n):
        total[i + 1] = total[i] + p[i]
    dp = [[0] * (n + 1) for _ in range(n)]
    for i in range(1, n + 1):
        dp[0][i] = 1
    for j in range(1, n):
        row = dp[j]
        start = j
        run = 0
        for i in range(j + 1, n + 1):
            limit = 2 * total[j] - total[i]
            while start > 0 and total[start - 1] >= limit:
                start -= 1
                run += dp[start][j]
            row[i] = run % mod  # viz: cell
    last = [0] * (n + 1)
    ways = [1] + [0] * n
    for i in range(1, n + 1):
        for j in range(i - 1, -1, -1):
            if total[i] - total[j] >= last[j]:
                ways[i] = ways[j]
                last[i] = total[i] - total[j]
                break
    return ways[n]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(count_splits(data[1:]))


main()
