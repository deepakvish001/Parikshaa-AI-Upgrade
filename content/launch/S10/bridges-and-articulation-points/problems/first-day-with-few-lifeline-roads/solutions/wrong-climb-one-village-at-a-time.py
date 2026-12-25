import sys


def few_lifelines_day(n, k, old, plan):
    # old, plan: lists of (u, v). Return the first day, 0 or -1.
    adj = [[] for _ in range(n + 1)]
    for i, (u, v) in enumerate(old, 1):
        adj[u].append((v, i))
        adj[v].append((u, i))
    tin = [0] * (n + 1)
    low = [0] * (n + 1)
    par = [0] * (n + 1)
    via = [0] * (n + 1)
    dep = [0] * (n + 1)
    pos = [0] * (n + 1)
    tin[1] = low[1] = timer = 1
    stack = [1]
    while stack:
        v = stack[-1]
        if pos[v] < len(adj[v]):
            u, i = adj[v][pos[v]]
            pos[v] += 1
            if i == via[v]:
                continue
            if not tin[u]:
                timer += 1
                tin[u] = low[u] = timer
                par[u], via[u], dep[u] = v, i, dep[v] + 1
                stack.append(u)
            elif tin[u] < low[v]:
                low[v] = tin[u]
        else:
            stack.pop()
            p = par[v]
            if p and low[v] < low[p]:
                low[p] = low[v]
    group = list(range(n + 1))
    lifelines = 0
    for v in range(2, n + 1):
        if low[v] > tin[par[v]]:
            lifelines += 1
        else:
            group[v] = par[v]

    def top(x):
        while group[x] != x:
            group[x] = group[group[x]]
            x = group[x]
        return x

    if lifelines <= k:
        return 0
    for day, (a, b) in enumerate(plan, 1):
        x, y = a, b
        while x != y:
            if dep[x] < dep[y]:
                x, y = y, x
            if top(x) == x and x != 1:
                group[x] = par[x]
                lifelines -= 1
            x = par[x]
        if lifelines <= k:
            return day
    return -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q, k = data[:4]
    roads = [(data[4 + 2 * i], data[5 + 2 * i]) for i in range(m + q)]
    print(few_lifelines_day(n, k, roads[:m], roads[m:]))


main()
