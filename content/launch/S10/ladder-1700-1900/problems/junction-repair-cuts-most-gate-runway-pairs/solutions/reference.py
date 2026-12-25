import sys


def worst_junction(n, gates, runways, edges):
    # Return (most lost flight paths, junction).
    adj = [[] for _ in range(n + 1)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    g = [0] + list(gates)
    r = [0] + list(runways)
    disc = [0] * (n + 1)
    low = [0] * (n + 1)
    par = [0] * (n + 1)
    ptr = [0] * (n + 1)
    apart_g = [0] * (n + 1)
    apart_r = [0] * (n + 1)
    apart = [0] * (n + 1)
    best = (0, 1)
    clock = 0
    for root in range(1, n + 1):
        if disc[root]:
            continue
        clock += 1
        disc[root] = low[root] = clock
        stack = [root]
        part = [root]
        while stack:
            u = stack[-1]
            if ptr[u] < len(adj[u]):
                v = adj[u][ptr[u]]
                ptr[u] += 1
                if not disc[v]:
                    clock += 1
                    disc[v] = low[v] = clock
                    par[v] = u
                    stack.append(v)
                    part.append(v)
                elif disc[v] < low[u]:
                    low[u] = disc[v]
                continue
            stack.pop()
            p = par[u]
            if not p:
                continue
            g[p] += g[u]
            r[p] += r[u]
            if low[u] < low[p]:
                low[p] = low[u]
            if low[u] >= disc[p]:
                apart_g[p] += g[u]
                apart_r[p] += r[u]
                apart[p] += g[u] * r[u]  # viz: piece
        all_g, all_r = g[root], r[root]
        for x in part:
            rest_g = all_g - apart_g[x] - gates[x - 1]
            rest_r = all_r - apart_r[x] - runways[x - 1]
            lost = all_g * all_r - apart[x] - rest_g * rest_r
            if lost > best[0] or (lost == best[0] and x < best[1]):
                best = (lost, x)
    return best


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m = d[0], d[1]
    gates = d[2:2 + n]
    runways = d[2 + n:2 + 2 * n]
    at = 2 + 2 * n
    edges = [(d[at + 2 * i], d[at + 2 * i + 1]) for i in range(m)]
    print(*worst_junction(n, gates, runways, edges))


main()
