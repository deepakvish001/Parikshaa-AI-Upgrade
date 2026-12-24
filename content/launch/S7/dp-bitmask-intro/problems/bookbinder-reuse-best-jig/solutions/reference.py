import sys


def fastest_binding(n, take, save):
    INF = 10**9
    dp = [INF] * (1 << n)
    dp[0] = 0
    columns = [[save[j][i] for j in range(n)] for i in range(n)]
    for mask in range((1 << n) - 1):
        inside = [j for j in range(n) if mask >> j & 1]
        base = dp[mask]
        for i in range(n):
            if mask >> i & 1:
                continue
            best = max(map(columns[i].__getitem__, inside), default=0)
            total = base + take[i] - best  # viz: bind
            if total < dp[mask | 1 << i]:
                dp[mask | 1 << i] = total
    return dp[-1]


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    take = d[1:1 + n]
    save = [d[1 + n + j * n:1 + n + (j + 1) * n] for j in range(n)]
    print(fastest_binding(n, take, save))


main()
