import sys
from itertools import combinations

# Simplest correct idea: try every way to choose the n students who go to centre A.
# For more than 16 students that is too many choices, so it falls back to a table over
# (students seen, how many of them sit at A), which is still exact but O(n^2).


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:4 * n + 1:2]]
    b = [int(x) for x in data[2:4 * n + 1:2]]
    m = 2 * n
    if m <= 16:
        best = None
        for group in combinations(range(m), n):
            inA = set(group)
            cost = sum(a[i] if i in inA else b[i] for i in range(m))
            if best is None or cost < best:
                best = cost
        print(best)
        return
    INF = float("inf")
    dp = [0] + [INF] * n   # dp[j]: least cost so far with j students at A
    for i in range(m):
        new = [INF] * (n + 1)
        for j in range(n + 1):
            if dp[j] == INF:
                continue
            if j + 1 <= n and dp[j] + a[i] < new[j + 1]:
                new[j + 1] = dp[j] + a[i]
            if (i - j) + 1 <= n and dp[j] + b[i] < new[j]:
                new[j] = dp[j] + b[i]
        dp = new
    print(dp[n])


main()
