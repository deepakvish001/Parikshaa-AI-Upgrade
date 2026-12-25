import sys


def cheapest_crossing(n, t):
    # t[0..n-1] are the stone times. Return the smallest total, or -1.
    inf = float("inf")
    cost = [0] + t + [0]
    best = [[inf] * 4 for _ in range(n + 2)]
    best[0][0] = 0
    low = [-1] * (n + 2)
    low[0] = 0
    for p in range(1, n + 2):
        if cost[p] >= 0:
            for j in range(1, min(3, p) + 1):
                for k in range(4):
                    if k != j:
                        best[p][j] = min(best[p][j], best[p - j][k] + cost[p])
        low[p] = -1 if min(best[p]) == inf else min(best[p])
        if low[p] >= 0:
            keep = best[p].index(min(best[p]))
            best[p] = [v if i == keep else inf for i, v in enumerate(best[p])]
    return low[n + 1]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    t = [int(x) for x in data[1:]]
    print(cheapest_crossing(n, t))


main()
