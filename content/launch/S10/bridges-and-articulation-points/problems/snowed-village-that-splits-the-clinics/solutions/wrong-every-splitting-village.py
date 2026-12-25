import sys


def splitting_villages(n, clinic, roads):
    # clinic[i - 1] is "C" when village i has a clinic. Return the risky villages in increasing order.
    adj = [[] for _ in range(n + 1)]
    for u, v in roads:
        adj[u].append(v)
        adj[v].append(u)
    tin = [0] * (n + 1)
    low = [0] * (n + 1)
    par = [0] * (n + 1)
    top = [0] * (n + 1)
    pos = [0] * (n + 1)
    mark = [0] + [1 if c == "C" else 0 for c in clinic]
    under = mark[:]
    parts = [0] * (n + 1)
    cut = [0] * (n + 1)
    timer = 0
    for root in range(1, n + 1):
        if tin[root]:
            continue
        timer += 1
        tin[root] = low[root] = timer
        top[root] = root
        stack = [root]
        while stack:
            v = stack[-1]
            if pos[v] < len(adj[v]):
                u = adj[v][pos[v]]
                pos[v] += 1
                if not tin[u]:
                    timer += 1
                    tin[u] = low[u] = timer
                    par[u], top[u] = v, root
                    stack.append(u)
                elif tin[u] < low[v]:
                    low[v] = tin[u]
            else:
                stack.pop()
                p = par[v]
                if p:
                    under[p] += under[v]
                    if low[v] < low[p]:
                        low[p] = low[v]
                    if low[v] >= tin[p] and under[v]:
                        parts[p] += 1
                        cut[p] += under[v]
    kids = [0] * (n + 1)
    hit = [0] * (n + 1)
    for v in range(1, n + 1):
        p = par[v]
        if p:
            kids[p] += 1
            if low[v] >= tin[p]:
                hit[p] = 1
    return [v for v in range(1, n + 1) if hit[v] and (par[v] or kids[v] > 1)]


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    roads = [(int(data[3 + 2 * i]), int(data[4 + 2 * i])) for i in range(m)]
    risky = splitting_villages(n, data[2], roads)
    print(len(risky))
    if risky:
        print(*risky)


main()
