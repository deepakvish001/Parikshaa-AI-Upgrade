import sys


def doubled_roads(n, roads, plans):
    # roads: list of (u, v); plans: list of (a, b, x, y). Return one number for each plan.
    adj = [[] for _ in range(n + 1)]
    for i, (u, v) in enumerate(roads, 1):
        adj[u].append((v, i))
        adj[v].append((u, i))
    tin = [0] * (n + 1)
    low = [0] * (n + 1)
    par = [0] * (n + 1)
    via = [0] * (n + 1)
    pos = [0] * (n + 1)
    tin[1] = low[1] = 1
    order = [1]
    stack = [1]
    while stack:
        v = stack[-1]
        if pos[v] < len(adj[v]):
            u, i = adj[v][pos[v]]
            pos[v] += 1
            if i == via[v]:
                continue
            if not tin[u]:
                order.append(u)
                tin[u] = low[u] = len(order)
                par[u], via[u] = v, i
                stack.append(u)
            elif tin[u] < low[v]:
                low[v] = tin[u]
        else:
            stack.pop()
            p = par[v]
            if p and low[v] < low[p]:
                low[p] = low[v]
    size = [1] * (n + 1)
    heavy = [0] * (n + 1)
    for v in order[:0:-1]:
        p = par[v]
        size[p] += size[v]
        if not heavy[p] or size[v] > size[heavy[p]]:
            heavy[p] = v
    head = [1] * (n + 1)
    level = [0] * (n + 1)
    weight = [0] * (n + 1)
    for v in order[1:]:
        p = par[v]
        head[v] = head[p] if heavy[p] == v else v
        level[v] = level[p] + 1
        weight[v] = weight[p] + (low[v] > tin[p])  # viz: weigh

    def dist(a, b):
        i, j = a, b
        while head[i] != head[j]:
            if level[head[i]] < level[head[j]]:
                i, j = j, i
            i = par[head[i]]
        meet = i if level[i] < level[j] else j
        return weight[a] + weight[b] - 2 * weight[meet]

    answers = []
    for a, b, x, y in plans:
        for v in order[1:]:
            weight[v] = weight[par[v]] + (low[v] > tin[par[v]])
        along = dist(a, b)
        both = along + dist(x, y)
        other = min(dist(a, x) + dist(b, y), dist(a, y) + dist(b, x))
        shared = max(0, (both - other) // 2)
        answers.append(along - shared)  # viz: plan
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    roads = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(m)]
    rest = data[3 + 2 * m:]
    plans = [tuple(rest[4 * j:4 * j + 4]) for j in range(q)]
    print("\n".join(map(str, doubled_roads(n, roads, plans))))


main()
