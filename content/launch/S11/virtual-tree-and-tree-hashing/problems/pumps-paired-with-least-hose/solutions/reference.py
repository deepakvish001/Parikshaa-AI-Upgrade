import sys


def least_hose(n, tracks, queries):
    # tracks: (a, b, length); queries: lists of pump junctions. Return the least hose for each query.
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

    held = [0] * (n + 1)
    answers = []
    for pumps in queries:
        keys = sorted(pumps, key=tin.__getitem__)
        both = set(keys)
        for a, b in zip(keys, keys[1:]):
            both.add(lca(a, b))
        vs = sorted(both, key=tin.__getitem__)
        for v in keys:
            held[v] = 1
        total = 0
        for i in range(len(vs) - 1, 0, -1):
            v = vs[i]
            top = lca(vs[i - 1], v)
            if held[v] % 2:
                total += dist[v] - dist[top]  # viz: stretch
            held[top] += held[v]
            held[v] = 0
        held[vs[0]] = 0
        answers.append(total)
    return answers


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, q = next(data), next(data)
    tracks = [(next(data), next(data), next(data)) for _ in range(n - 1)]
    queries = [[next(data) for _ in range(next(data))] for _ in range(q)]
    print(*least_hose(n, tracks, queries), sep="\n")


main()
