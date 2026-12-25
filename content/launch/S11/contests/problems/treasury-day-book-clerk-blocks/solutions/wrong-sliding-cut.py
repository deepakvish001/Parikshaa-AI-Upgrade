import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, t = data[:3]
    a = data[3:3 + n]
    cost = [[0] * (n + 1) for _ in range(n + 1)]
    for r in range(1, n + 1):
        add = 0
        total = 0
        ends = []
        for l in range(r, 0, -1):
            total += a[l - 1]
            add += total == t
            cost[l][r] = cost[l][r - 1] + add
    best = [0] + [10 ** 18] * n
    for m in range(k):
        nxt = [10 ** 18] * (n + 1)
        i = m
        for j in range(m + 1, n + 1):
            while i + 1 < j and best[i + 1] + cost[i + 2][j] <= best[i] + cost[i + 1][j]:
                i += 1
            nxt[j] = best[i] + cost[i + 1][j]
        best = nxt
    print(best[n])


main()
