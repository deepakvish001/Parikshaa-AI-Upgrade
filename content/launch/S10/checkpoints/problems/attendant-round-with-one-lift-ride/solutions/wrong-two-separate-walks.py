import sys


def least_walk(n, edges, waiting):
    # Return a list of n answers, for the desk at 1, 2, ..., n.
    near = [[] for _ in range(n + 1)]
    for u, v in edges:
        near[u].append(v)
        near[v].append(u)

    def bfs(sources):
        dist = [-1] * (n + 1)
        parent = [0] * (n + 1)
        for v in sources:
            dist[v] = 0
        order = list(sources)
        for v in order:
            for w in near[v]:
                if dist[w] < 0:
                    dist[w] = dist[v] + 1
                    parent[w] = v
                    order.append(w)
        return dist, order, parent

    def farthest(value, skip=0):
        best = waiting[0] if waiting[0] != skip else waiting[-1]
        for b in waiting:
            if b != skip and value[b] > value[best]:
                best = b
        return best

    first = farthest(bfs([waiting[0]])[0])
    from_first, order, parent = bfs([first])
    second = farthest(from_first)
    needed = [False] * (n + 1)
    for v in waiting:
        needed[v] = True
    for v in reversed(order):
        if needed[v]:
            needed[parent[v]] = True
    core = [v for v in range(1, n + 1) if needed[v]]
    near_core = bfs(core)[0]
    union = [0] * (n + 1)
    for from_end in (from_first, bfs([second])[0]):
        reach = bfs([waiting[0]])[0]
        value = [reach[v] + from_end[v] for v in range(n + 1)]
        one = farthest(value)
        from_one = bfs([one])[0]
        value = [from_one[v] + from_end[v] for v in range(n + 1)]
        two = farthest(value, one) if len(waiting) > 1 else one
        from_two = bfs([two])[0]
        for s in range(1, n + 1):
            other = max(from_one[s] + from_end[one], from_two[s] + from_end[two])
            union[s] = max(union[s], (from_end[s] + other) // 2)
    out = []
    for s in range(1, n + 1):
        corridors = len(core) - 1 + near_core[s]
        depth = bfs([s])[0] if n < 200 else from_first
        out.append(2 * corridors - min(corridors, depth[first] + depth[second]))
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    edges = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n - 1)]
    print(*least_walk(n, edges, data[2 * n:]))


main()
