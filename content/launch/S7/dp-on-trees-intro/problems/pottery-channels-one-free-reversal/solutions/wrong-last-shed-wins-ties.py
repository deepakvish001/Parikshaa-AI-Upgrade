import sys


def clay_shed(n, parent, up, cost):
    # parent[i], up[i], cost[i] for i = 2..n. Return (shed, amount).
    sub = [0] * (n + 1)
    one = [0] * (n + 1)
    two = [0] * (n + 1)
    total = [0] * (n + 1)
    for v in range(n, 1, -1):
        p = parent[v]
        branch = max(sub[v], cost[v] if up[v] else 0)
        if branch > one[p]:
            one[p], two[p] = branch, one[p]
        elif branch > two[p]:
            two[p] = branch
        sub[p] = one[p]
        total[1] += cost[v] if up[v] else 0
    side = [0] * (n + 1)
    path = [0] * (n + 1)
    best, pay = 1, total[1] - sub[1]
    for v in range(2, n + 1):
        p = parent[v]
        total[v] = total[p] + (-cost[v] if up[v] else cost[v])
        branch = max(sub[v], cost[v] if up[v] else 0)
        side[v] = max(side[p], two[p] if branch == one[p] else one[p])
        path[v] = max(path[p], 0 if up[v] else cost[v])
        now = total[v] - max(side[v], path[v], sub[v])  # viz: move
        if now <= pay:
            best, pay = v, now
    return best, pay


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    parent = [0, 0] + data[1:n]
    up = [0, 0] + data[n:2 * n - 1]
    cost = [0, 0] + data[2 * n - 1:]
    print(*clay_shed(n, parent, up, cost))


main()
