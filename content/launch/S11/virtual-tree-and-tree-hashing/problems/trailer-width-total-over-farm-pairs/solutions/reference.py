import sys


def width_sums(n, tracks, queries):
    # tracks: (a, b, width); queries: lists of farm junctions. Return the sum for each query.
    adj = [[] for _ in range(n + 1)]
    for a, b, w in tracks:
        adj[a].append((b, w))
        adj[b].append((a, w))
    par, low = [1] * (n + 1), [10**9] * (n + 1)
    dep, dist, tin = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    stack, clock = [1], 0
    while stack:
        v = stack.pop()
        tin[v] = clock
        clock += 1
        for u, w in adj[v]:
            if u != par[v]:
                par[u], low[u] = v, w
                dep[u], dist[u] = dep[v] + 1, dist[v] + w
                stack.append(u)
    up, mins = [par], [low]
    for _ in range(n.bit_length() - 1):
        half, m = up[-1], mins[-1]
        up.append([half[x] for x in half])
        mins.append([min(m[x], m[half[x]]) for x in range(n + 1)])

    def lca(a, b):
        if dep[a] < dep[b]:
            a, b = b, a
        d, j = dep[a] - dep[b], 0
        while d:
            if d & 1:
                a = up[j][a]
            d >>= 1
            j += 1
        if a == b:
            return a
        for row in reversed(up):
            if row[a] != row[b]:
                a, b = row[a], row[b]
        return par[a]
    def narrowest(v, top):
        d, j, best = dep[v] - dep[top], 0, 10**9
        while d:
            if d & 1:
                best = min(best, mins[j][v])
                v = up[j][v]
            d >>= 1
            j += 1
        return best

    group, farms = [0] * (n + 1), [0] * (n + 1)

    def find(x):
        while group[x] != x:
            group[x] = group[group[x]]
            x = group[x]
        return x

    answers = []
    for listed in queries:
        keys = sorted(listed, key=tin.__getitem__)
        both = set(keys)
        for a, b in zip(keys, keys[1:]):
            both.add(lca(a, b))
        vs = sorted(both, key=tin.__getitem__)
        for v in vs:
            group[v], farms[v] = v, 0
        for v in keys:
            farms[v] = 1
        links = []
        for i in range(1, len(vs)):
            top = lca(vs[i - 1], vs[i])
            links.append((narrowest(vs[i], top), vs[i], top))
        links.sort(reverse=True)
        total = 0
        for width, v, top in links:
            x, y = find(v), find(top)
            total += width * farms[x] * farms[y]  # viz: merge
            group[x] = y
            farms[y] += farms[x]
        answers.append(total)
    return answers


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, q = next(data), next(data)
    tracks = [(next(data), next(data), next(data)) for _ in range(n - 1)]
    queries = [[next(data) for _ in range(next(data))] for _ in range(q)]
    print(*width_sums(n, tracks, queries), sep="\n")


main()
