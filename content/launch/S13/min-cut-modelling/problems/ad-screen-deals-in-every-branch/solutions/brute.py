import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    parent = [0, 0] + data[2:n + 1]
    cost = data[n + 1:2 * n + 1]
    deals = []
    for i in range(m):
        v, u, p = data[2 * n + 1 + 3 * i:2 * n + 4 + 3 * i]
        need = 1 << (v - 1)
        while v != u:
            v = parent[v]
            need |= 1 << (v - 1)
        deals.append((need, p))
    branch = [0] * (n + 1)
    for x in range(1, n + 1):
        y = x
        while y:
            branch[y] |= 1 << (x - 1)
            y = parent[y]
    best = [0] * (n + 1)
    for chosen in range(1 << n):
        profit = sum(p for need, p in deals if need & chosen == need)
        profit -= sum(cost[i] for i in range(n) if chosen >> i & 1)
        for x in range(1, n + 1):
            if chosen & branch[x] == chosen and profit > best[x]:
                best[x] = profit
    print(*best[1:])


main()
