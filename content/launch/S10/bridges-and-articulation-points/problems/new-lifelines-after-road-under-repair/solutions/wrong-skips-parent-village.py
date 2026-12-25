import sys


def new_lifelines(n, roads):
    # roads: list of (u, v). Return one count for every road.
    import random
    rnd = random.Random(987654321)
    m = len(roads)
    adj = [[] for _ in range(n + 1)]
    for e, (u, v) in enumerate(roads):
        adj[u].append((v, e))
        adj[v].append((u, e))
    tin = [0] * (n + 1)
    parent = [0] * (n + 1)
    via = [-1] * (n + 1)
    at = [0] * (n + 1)
    acc = [0] * (n + 1)
    val = [0] * m
    order = []
    for root in range(1, n + 1):
        if tin[root]:
            continue
        order.append(root)
        tin[root] = len(order)
        stack = [root]
        while stack:
            u = stack[-1]
            if at[u] == len(adj[u]):
                stack.pop()
                continue
            v, e = adj[u][at[u]]
            at[u] += 1
            if not tin[v]:
                order.append(v)
                tin[v] = len(order)
                parent[v] = u
                via[v] = e
                stack.append(v)
            elif v != parent[u] and tin[v] < tin[u]:
                val[e] = rnd.getrandbits(60)
                acc[u] ^= val[e]
                acc[v] ^= val[e]
    for u in reversed(order):
        if parent[u]:
            val[via[u]] = acc[u]
            acc[parent[u]] ^= acc[u]
    count = {}
    for x in val:
        count[x] = count.get(x, 0) + 1
    answer = [0] * m
    for i in range(m):
        answer[i] = count[val[i]] - 1 if val[i] else 0  # viz: road
    return answer


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    it = iter(data[2:])
    roads = [(int(a), int(b)) for a, b in zip(it, it)]
    print(*new_lifelines(n, roads))


main()
