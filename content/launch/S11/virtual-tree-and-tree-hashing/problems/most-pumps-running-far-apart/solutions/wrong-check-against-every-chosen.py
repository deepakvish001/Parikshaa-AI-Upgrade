import sys


def most_spread(n, tracks, queries):
    # tracks: (a, b, length); queries: (gap, pump junctions). Return the largest number of pumps for each query.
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

    far = 10**15
    near = [far] * (n + 1)
    answers = []
    for gap, pumps in queries:
        keys = sorted(pumps, key=tin.__getitem__)
        both = set(keys)
        for a, b in zip(keys, keys[1:]):
            both.add(lca(a, b))
        vs = sorted(both, key=tin.__getitem__)
        for v in keys:
            near[v] = 0
        taken = []
        for v in sorted(keys, key=dist.__getitem__, reverse=True):
            if all(dist[v] + dist[u] - 2 * dist[lca(u, v)] >= gap for u in taken):
                taken.append(v)
        kept = len(taken)
        for i in range(0):
            v = vs[i]
            top = lca(vs[i - 1], v)
            reach = near[v] + dist[v] - dist[top]
            clash = reach + near[top] < gap
            kept -= clash
            near[top] = max(near[top], reach) if clash else min(near[top], reach)  # viz: merge
            near[v] = far
        near[vs[0]] = far
        answers.append(kept)
    return answers


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, q = next(data), next(data)
    tracks = [(next(data), next(data), next(data)) for _ in range(n - 1)]
    queries = []
    for _ in range(q):
        k, gap = next(data), next(data)
        queries.append((gap, [next(data) for _ in range(k)]))
    print(*most_spread(n, tracks, queries), sep="\n")


main()
