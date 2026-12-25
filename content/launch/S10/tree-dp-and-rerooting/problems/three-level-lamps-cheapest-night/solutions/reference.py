import sys


def cheapest_night(n, level, cost, u, v):
    # level[1..n] and cost[1..n]; road i joins u[i] and v[i]. Return the cost or -1.
    adj = [[] for _ in range(n + 1)]
    for a, b in zip(u, v):
        adj[a].append(b)
        adj[b].append(a)
    parent = [0] * (n + 1)
    order = [1]
    for x in order:
        for y in adj[x]:
            if y != parent[x]:
                parent[y] = x
                order.append(y)
    far = 10**18
    # total[x][own][r]: cheapest children of x when x is turned own times and their turns add to r
    total = [[[0, far, far] for _ in range(3)] for _ in range(n + 1)]
    for x in reversed(order):
        best = [[far] * 3 for _ in range(3)]
        for own in range(3):
            for up in range(3):
                need = (-level[x] - own - up) % 3
                best[own][up] = own * cost[x] + total[x][own][need]
        p = parent[x]  # viz: solve
        if p:
            for t in range(3):
                z, o, w = best[0][t], best[1][t], best[2][t]
                a, b, c = total[p][t]
                total[p][t] = [min(a + z, c + o, b + w), min(b + z, a + o, c + w), min(c + z, b + o, a + w)]  # viz: join
    answer = min(best[0][0], best[1][0], best[2][0])
    return answer if answer < far else -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    level = [0] + data[1:n + 1]
    cost = [0] + data[n + 1:2 * n + 1]
    rest = data[2 * n + 1:]
    print(cheapest_night(n, level, cost, rest[0::2], rest[1::2]))


main()
