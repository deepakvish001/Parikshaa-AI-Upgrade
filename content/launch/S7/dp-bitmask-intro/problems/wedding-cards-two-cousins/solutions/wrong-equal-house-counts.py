import sys


def later_return(n, t):
    INF = 10**9
    size = 1 << n
    dp = [[INF] * n for _ in range(size)]
    for i in range(n):
        dp[1 << i][i] = t[0][i + 1]
    trip = [0] * size
    for mask in range(1, size):
        rest = [(j, mask | 1 << j) for j in range(n) if not mask >> j & 1]
        best = INF
        for last in range(n):
            here = dp[mask][last]
            if here == INF:
                continue
            row = t[last + 1]  # viz: ride
            if here + row[0] < best:
                best = here + row[0]
            for j, bigger in rest:
                if here + row[j + 1] < dp[bigger][j]:
                    dp[bigger][j] = here + row[j + 1]
        trip[mask] = best
    return min(max(trip[m], trip[size - 1 - m]) for m in range(size) if bin(m).count("1") == n // 2)


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    t = [d[1 + i * (n + 1):1 + (i + 1) * (n + 1)] for i in range(n + 1)]
    print(later_return(n, t))


main()
