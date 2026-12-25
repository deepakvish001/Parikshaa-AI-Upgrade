import sys


def least_total(n, weight, check, parent, length):
    # Junctions are 1..n; index 0 of every list is unused, parent[1] and length[1] are 0.
    kids = [[] for _ in range(n + 1)]
    mass = [0] * (n + 1)
    spent = [0] * (n + 1)
    cost = [0] * (n + 1)
    for v in range(n, 0, -1):
        now = check[v]
        total = weight[v] * check[v]
        heavy = weight[v]
        left = list(kids[v])
        order = []
        while left:
            best = left[0]
            for c in left:
                if (spent[c] + 2 * length[c]) * mass[best] < (spent[best] + 2 * length[best]) * mass[c]:
                    best = c
            left.remove(best)
            order.append(best)
        kids[v] = order
        for c in kids[v]:
            total += mass[c] * (now + length[c]) + cost[c]  # viz: child
            now += 2 * length[c] + spent[c]
            heavy += mass[c]
        mass[v], spent[v], cost[v] = heavy, now, total
        if v > 1:
            kids[parent[v]].append(v)  # viz: up
    return cost[1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    weight = [0] + data[1:n + 1]
    check = [0] + data[n + 1:2 * n + 1]
    parent = [0, 0] + data[2 * n + 1:3 * n]
    length = [0, 0] + data[3 * n:4 * n - 1]
    print(least_total(n, weight, check, parent, length))


main()
