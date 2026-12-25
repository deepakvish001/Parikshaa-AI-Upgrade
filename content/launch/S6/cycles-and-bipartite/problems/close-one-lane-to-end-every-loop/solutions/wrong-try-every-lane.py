import sys


def acyclic(n, adj, indeg, lanes, skip):
    left = indeg[:]
    if skip:
        left[lanes[skip - 1][1]] -= 1
    ready = [v for v in range(1, n + 1) if not left[v]]
    done = 0
    while ready:
        u = ready.pop()
        done += 1  # viz: peel
        for v, i in adj[u]:
            if i != skip:
                left[v] -= 1
                if not left[v]:
                    ready.append(v)
    return done == n


def find_loop(n, adj):
    color = [0] * (n + 1)
    parent = [0] * (n + 1)
    into = [0] * (n + 1)
    used = [0] * (n + 1)
    for s in range(1, n + 1):
        if color[s]:
            continue
        color[s] = 1
        stack = [s]
        while stack:
            u = stack[-1]
            if used[u] == len(adj[u]):
                color[u] = 2
                stack.pop()
                continue
            v, i = adj[u][used[u]]
            used[u] += 1
            if color[v] == 0:
                color[v] = 1
                parent[v] = u
                into[v] = i
                stack.append(v)
            elif color[v] == 1:
                loop = [i]
                while u != v:
                    loop.append(into[u])
                    u = parent[u]
                return loop
    return []


def lane_to_close(n, lanes):
    adj = [[] for _ in range(n + 1)]
    indeg = [0] * (n + 1)
    for i, (u, v) in enumerate(lanes, 1):
        adj[u].append((v, i))
        indeg[v] += 1
    loop = find_loop(n, adj)
    if not loop:
        return 0
    for i in range(1, len(lanes) + 1):
        if acyclic(n, adj, indeg, lanes, i):
            return i
    return -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    lanes = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
    print(lane_to_close(n, lanes))


main()
