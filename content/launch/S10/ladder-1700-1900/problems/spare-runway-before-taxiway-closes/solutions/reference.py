import sys


def spare_runway(n, plane, edges, runways):
    # Return (worst number of stranded planes, junction of the new runway).
    adj = [[] for _ in range(n + 1)]
    for i, (u, v) in enumerate(edges):
        adj[u].append((v, i))
        adj[v].append((u, i))
    total = [0] + list(plane)
    have = [0] * (n + 1)
    for x in runways:
        have[x] = 1
    disc = [0] * (n + 1)
    low = [0] * (n + 1)
    par = [0] * (n + 1)
    via = [-1] * (n + 1)
    ptr = [0] * (n + 1)
    root = runways[0]
    order = [root]
    disc[root] = low[root] = 1
    stack = [root]
    while stack:
        u = stack[-1]
        if ptr[u] < len(adj[u]):
            v, e = adj[u][ptr[u]]
            ptr[u] += 1
            if e == via[u]:
                continue
            if not disc[v]:
                order.append(v)
                disc[v] = low[v] = len(order)
                par[v] = u
                via[v] = e
                stack.append(v)
            elif disc[v] < low[u]:
                low[u] = disc[v]
        else:
            stack.pop()
            p = par[u]
            if p:
                low[p] = min(low[p], low[u])
    value = [0] * (n + 1)
    deep = [0] * (n + 1)
    one = [0] * (n + 1)
    two = [0] * (n + 1)
    for u in reversed(order[1:]):
        p = par[u]
        total[p] += total[u]
        have[p] += have[u]
        if low[u] > disc[p] and not have[u]:
            value[u] = total[u]
        deep[u] = max(value[u], one[u])  # viz: up
        if deep[u] > one[p]:
            one[p], two[p] = deep[u], one[p]
        elif deep[u] > two[p]:
            two[p] = deep[u]
    out = [0] * (n + 1)
    for u in order[1:]:
        p = par[u]
        out[u] = max(out[p], two[p] if deep[u] == one[p] else one[p])
    return min((max(out[u], one[u]), u) for u in range(1, n + 1))


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m, r = d[0], d[1], d[2]
    plane = d[3:3 + n]
    runways = d[3 + n:3 + n + r]
    at = 3 + n + r
    edges = [(d[at + 2 * i], d[at + 2 * i + 1]) for i in range(m)]
    print(*spare_runway(n, plane, edges, runways))


main()
