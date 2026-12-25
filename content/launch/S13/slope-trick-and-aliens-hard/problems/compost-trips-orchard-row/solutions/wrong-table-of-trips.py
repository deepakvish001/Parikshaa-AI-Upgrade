import sys


def solve(n, a, w, k):
    # best[x][t]: least loss so far, the last tree has x baskets, t trips were started
    top = max(a)
    k = min(k, sum(a))
    inf = float("inf")
    best = [[inf] * (k + 1) for _ in range(top + 1)]
    best[0][0] = 0
    for i in range(n):
        new = [[inf] * (k + 1) for _ in range(top + 1)]
        for x in range(top + 1):
            for t in range(k + 1):
                if best[x][t] == inf:
                    continue
                for y in range(top + 1):
                    used = t + max(0, y - x)
                    if used <= k:
                        cost = best[x][t] + w[i] * abs(y - a[i])
                        if cost < new[y][used]:
                            new[y][used] = cost
        best = new
    return min(min(row) for row in best)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    a = data[2:2 + n]
    w = data[2 + n:2 + 2 * n]
    for k in data[2 + 2 * n:2 + 2 * n + q]:
        print(solve(n, a, w, k))


main()
