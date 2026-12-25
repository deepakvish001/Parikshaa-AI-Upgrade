import sys


def move_returns(n, k, parent, dist, have, room):
    # Lists are indexed 1..n. parent[i] and dist[i] matter for i >= 2.
    # Return (total van distance, boxes left outside depot 1).
    kids = [[] for _ in range(n + 1)]
    for i in range(2, n + 1):
        kids[parent[i]].append(i)
    order = [1]
    for u in order:
        order.extend(kids[u])
    got = [0] * (n + 1)
    space = [0] * (n + 1)
    cost = 0
    left = 0
    for u in reversed(order):
        total = have[u] + got[u]
        fit = room[u] + space[u]
        up = max(0, total - fit)
        if u == 1:
            left = up
        else:
            cost += (up + k - 1) // k * dist[u]
            got[parent[u]] += total
            space[parent[u]] += fit
    return cost, left


def main():
    d = iter(map(int, sys.stdin.read().split()))
    n, k = next(d), next(d)
    parent = [0, 0] + [next(d) for _ in range(n - 1)]
    dist = [0, 0] + [next(d) for _ in range(n - 1)]
    have = [0] + [next(d) for _ in range(n)]
    room = [0] + [next(d) for _ in range(n)]
    print(*move_returns(n, k, parent, dist, have, room))


main()
