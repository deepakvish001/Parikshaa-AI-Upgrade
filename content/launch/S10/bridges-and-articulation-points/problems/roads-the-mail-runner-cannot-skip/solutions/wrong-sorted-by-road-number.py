import sys


def must_cross(n, s, t, roads):
    # roads: list of (u, v). Return the compulsory road numbers in walking order, or [-1].
    adj = [[] for _ in range(n + 1)]
    for i, (u, v) in enumerate(roads, 1):
        adj[u].append((v, i))
        adj[v].append((u, i))
    tin = [0] * (n + 1)
    low = [0] * (n + 1)
    par = [0] * (n + 1)
    via = [0] * (n + 1)
    pos = [0] * (n + 1)
    tin[s] = low[s] = timer = 1
    stack = [s]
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
                par[u], via[u] = v, i
                stack.append(u)
            elif tin[u] < low[v]:
                low[v] = tin[u]
        else:
            stack.pop()
            p = par[v]
            if p and low[v] < low[p]:
                low[p] = low[v]
    if not tin[t]:
        return [-1]
    found = []
    v = t
    while v != s:
        p = par[v]
        if low[v] > tin[p]:  # viz: check
            found.append(via[v])
        v = p
    return sorted(found)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, s, t = data[:4]
    roads = [(data[4 + 2 * i], data[5 + 2 * i]) for i in range(m)]
    found = must_cross(n, s, t, roads)
    if found == [-1]:
        print(-1)
    else:
        print(len(found))
        if found:
            print(*found)


main()
