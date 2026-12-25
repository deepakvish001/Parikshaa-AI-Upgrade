import sys


def one_post(n, posts, roads):
    # posts: villages that have a post. roads: list of (u, v). Return (village, still exposed).
    adj = [[] for _ in range(n + 1)]
    for e, (u, v) in enumerate(roads):
        adj[u].append((v, e))
        adj[v].append((u, e))
    tin = [0] * (n + 1)
    low = [0] * (n + 1)
    parent = [0] * (n + 1)
    via = [-1] * (n + 1)
    at = [0] * (n + 1)
    start = posts[0]
    tin[start] = low[start] = 1
    order = [start]
    stack = [start]
    while stack:
        u = stack[-1]
        if at[u] < len(adj[u]):
            v, e = adj[u][at[u]]
            at[u] += 1
            if not tin[v]:
                order.append(v)
                tin[v] = low[v] = len(order)
                parent[v] = u
                via[v] = e
                stack.append(v)
            elif e != via[u]:
                low[u] = min(low[u], tin[v])
        else:
            stack.pop()
            if parent[u]:
                low[parent[u]] = min(low[parent[u]], low[u])
    group = [0] * (n + 1)
    up, size, smallest = [], [], []
    for u in order:
        p = parent[u]
        if p and low[u] <= tin[p]:
            group[u] = group[p]
        else:
            group[u] = len(up)
            up.append(group[p] if p else 0)
            size.append(0)
            smallest.append(u)
        c = group[u]
        size[c] += 1
        smallest[c] = min(smallest[c], u)
    total = len(up)
    has = [False] * total
    for p in posts:
        has[group[p]] = True
    for c in range(total - 1, 0, -1):
        if has[c]:
            has[up[c]] = True
    gain = [0] * total
    exposed = 0
    for c in range(total):
        if not has[c]:
            gain[c] = gain[up[c]] + size[c]  # viz: group
            exposed += size[c]
    deep = [0] * total
    for c in range(total):
        if not has[c]:
            deep[c] = deep[up[c]] + 1
    far = max(deep)
    pick = min((c for c in range(total) if deep[c] == far), key=lambda c: smallest[c])
    village, top = smallest[pick], gain[pick]
    return village, exposed - top


def main():
    data = sys.stdin.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    posts = [int(x) for x in data[3:3 + k]]
    it = iter(data[3 + k:])
    roads = [(int(a), int(b)) for a, b in zip(it, it)]
    print(*one_post(n, posts, roads))


main()
