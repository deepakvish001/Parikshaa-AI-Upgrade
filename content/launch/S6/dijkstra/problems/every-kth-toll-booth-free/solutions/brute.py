import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    roads = [data[3 + 3 * i:6 + 3 * i] for i in range(m)]
    big = 10**18
    cost = [[big] * k for _ in range(n + 1)]
    cost[1][0] = 0
    changed = True
    while changed:
        changed = False
        for a, b, w in roads:
            for u, v in ((a, b), (b, a)):
                for c in range(k):
                    if cost[u][c] == big:
                        continue
                    pay = 0 if c == k - 1 else w
                    if cost[u][c] + pay < cost[v][(c + 1) % k]:
                        cost[v][(c + 1) % k] = cost[u][c] + pay
                        changed = True
    best = min(cost[n])
    print(-1 if best == big else best)


main()
