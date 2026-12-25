import sys


def new_causeways(n, marked, edges):
    # marked: list of ration islands; edges: list of (u, v). Return the number of new causeways.
    adj = [[] for _ in range(n + 1)]
    for i, (a, b) in enumerate(edges):
        adj[a].append((b, i))
        adj[b].append((a, i))
    cnt = [0] * (n + 1)
    for x in marked:
        cnt[x] = 1
    root = marked[0]
    tin = [0] * (n + 1)
    low = [0] * (n + 1)
    par = [0] * (n + 1)
    via = [-1] * (n + 1)
    nxt = [0] * (n + 1)
    group = list(range(n + 1))

    def find(x):
        while group[x] != x:
            group[x] = group[group[x]]
            x = group[x]
        return x

    for skip in range(len(edges)):
        a, b = edges[skip]
        seen = {a}
        todo = [a]
        for x in todo:
            for y, e in adj[x]:
                if e != skip and y not in seen:
                    seen.add(y)
                    todo.append(y)
    needed = []
    timer = 1
    tin[root] = low[root] = 1
    stack = [root]
    while stack:
        v = stack[-1]
        if nxt[v] < len(adj[v]):
            w, e = adj[v][nxt[v]]
            nxt[v] += 1
            if e == via[v]:
                continue
            if tin[w]:
                low[v] = min(low[v], tin[w])
            else:
                timer += 1
                tin[w] = low[w] = timer
                via[w] = e
                par[w] = v
                stack.append(w)
            continue
        stack.pop()
        p = par[v]
        if p:
            cnt[p] += cnt[v]  # viz: back
            low[p] = min(low[p], low[v])
            if low[v] <= tin[p]:
                group[find(v)] = find(p)
            elif cnt[v]:
                needed.append((p, v))
    degree = [0] * (n + 1)
    for p, v in needed:
        degree[find(p)] += 1
        degree[find(v)] += 1
    ends = degree.count(1)
    return (ends + 1) // 2


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    marked = data[3:3 + k]
    rest = data[3 + k:]
    edges = list(zip(rest[0::2], rest[1::2]))
    print(new_causeways(n, marked, edges))


main()
