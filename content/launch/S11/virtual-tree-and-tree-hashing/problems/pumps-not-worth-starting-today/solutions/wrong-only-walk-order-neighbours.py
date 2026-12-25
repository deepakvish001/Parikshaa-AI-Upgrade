import sys


def count_idle(n, tracks, queries):
    # tracks: (a, b, length); queries: lists of (junction, start minute). Return the count for each query.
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

    far = 10**18
    first, source, second = [far] * (n + 1), [0] * (n + 1), [far] * (n + 1)

    def offer(v, value, origin):
        if value < first[v]:
            second[v] = first[v]
            first[v], source[v] = value, origin
        elif value < second[v]:
            second[v] = value

    answers = []
    for pumps in queries:
        keys = sorted((v for v, _ in pumps), key=tin.__getitem__)
        both = set(keys)
        for a, b in zip(keys, keys[1:]):
            both.add(lca(a, b))
        vs = sorted(both, key=tin.__getitem__)
        above = [0] + [lca(vs[i - 1], vs[i]) for i in range(1, len(vs))]
        for v, t in pumps:
            offer(v, t, v)
        for i in range(len(vs) - 1, 0, -1):
            v, top = vs[i], above[i]
            offer(top, first[v] + dist[v] - dist[top], v)  # viz: rise
        for i in range(1, len(vs)):
            v, top = vs[i], above[i]
            value = first[top] if source[top] != v else second[top]
            offer(v, value + dist[v] - dist[top], top)  # viz: sink
        idle = 0
        when = dict(pumps)
        for i, v in enumerate(keys):
            near = keys[max(0, i - 1) : i] + keys[i + 1 : i + 2]
            if any(when[u] + dist[u] + dist[v] - 2 * dist[lca(u, v)] <= when[v] for u in near):
                idle += 1
        answers.append(idle)
        for v in vs:
            first[v] = second[v] = far
            source[v] = 0
    return answers


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, q = next(data), next(data)
    tracks = [(next(data), next(data), next(data)) for _ in range(n - 1)]
    queries = [[(next(data), next(data)) for _ in range(next(data))] for _ in range(q)]
    print(*count_idle(n, tracks, queries), sep="\n")


main()
