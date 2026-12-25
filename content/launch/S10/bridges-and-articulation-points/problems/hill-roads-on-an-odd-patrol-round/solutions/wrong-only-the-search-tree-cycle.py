import sys


def odd_round_roads(n, roads):
    # roads: list of (u, v). Return a string with "1" or "0" for every road.
    adj = [[] for _ in range(n + 1)]
    for u, v in roads:
        adj[u].append(v)
        adj[v].append(u)
    tin = [0] * (n + 1)
    low = [0] * (n + 1)
    par = [0] * (n + 1)
    dep = [0] * (n + 1)
    pos = [0] * (n + 1)
    order = []
    for root in range(1, n + 1):
        if tin[root]:
            continue
        order.append(root)
        tin[root] = low[root] = len(order)
        stack = [root]
        while stack:
            v = stack[-1]
            if pos[v] < len(adj[v]):
                u = adj[v][pos[v]]
                pos[v] += 1
                if not tin[u]:
                    order.append(u)
                    tin[u] = low[u] = len(order)
                    par[u], dep[u] = v, dep[v] + 1
                    stack.append(u)
                elif tin[u] < low[v]:
                    low[v] = tin[u]
            else:
                stack.pop()
                p = par[v]
                if p and low[v] < low[p]:
                    low[p] = low[v]
    group = [0] * (n + 1)
    for v in order:
        p = par[v]
        if p:
            group[v] = v if low[v] >= tin[p] else group[p]  # viz: block
    odd = [False] * (n + 1)
    lower = [a if tin[a] > tin[b] else b for a, b in roads]
    for i, (a, b) in enumerate(roads):
        if (dep[a] - dep[b]) % 2 == 0:  # viz: parity
            odd[group[lower[i]]] = True
    marked = [False] * (n + 1)
    for i, (a, b) in enumerate(roads):
        if (dep[a] - dep[b]) % 2 == 0:
            v = lower[i]
            stop = a + b - v
            while v != stop:
                marked[v] = True
                v = par[v]
    out = []
    for i, (a, b) in enumerate(roads):
        v = lower[i]
        other = a + b - v
        even = (dep[a] - dep[b]) % 2 == 0
        out.append("1" if even or (par[v] == other and marked[v]) else "0")
    return "".join(out)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    roads = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
    answer = odd_round_roads(n, roads)
    print(answer.count("1"))
    if m:
        print(answer)


main()
