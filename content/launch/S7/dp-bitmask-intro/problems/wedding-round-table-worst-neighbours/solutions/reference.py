import sys


def calmest_table(n, q):
    INF = 2 * 10**9
    dp = [[INF] * n for _ in range(1 << n)]
    dp[1][0] = 0
    for mask in range(1, 1 << n, 2):
        rest = [(j, mask | 1 << j) for j in range(n) if not mask >> j & 1]
        for last in range(n):
            here = dp[mask][last]
            if here == INF:
                continue
            row = q[last]  # viz: seat
            for j, bigger in rest:
                worst = here if here > row[j] else row[j]
                if worst < dp[bigger][j]:
                    dp[bigger][j] = worst
    return min(max(dp[-1][last], q[last][0]) for last in range(1, n))


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    q = [d[1 + i * n:1 + (i + 1) * n] for i in range(n)]
    print(calmest_table(n, q))


main()
