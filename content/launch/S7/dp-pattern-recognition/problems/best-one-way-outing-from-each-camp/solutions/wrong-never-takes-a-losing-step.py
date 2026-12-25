import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    v = data[1:n + 1]
    near = [[] for _ in range(n)]
    for i in range(n + 1, len(data), 3):
        a, b, w = data[i] - 1, data[i + 1] - 1, data[i + 2]
        near[a].append((b, w))
        near[b].append((a, w))
    order = [0]
    parent = [-1] * n
    cost = [0] * n
    for u in order:
        for x, w in near[u]:
            if x != parent[u]:
                parent[x] = u
                cost[x] = w
                order.append(x)
    first = [0] * n
    second = [0] * n
    for u in reversed(order[1:]):
        p = parent[u]
        if v[u] < cost[u]:
            continue
        gain = v[u] + first[u] - cost[u]
        if gain > first[p]:
            second[p] = first[p]
            first[p] = gain
        elif gain > second[p]:
            second[p] = gain
    up = [0] * n
    for u in order[1:]:
        p = parent[u]
        if v[p] < cost[u]:
            continue
        mine = v[u] + first[u] - cost[u] if v[u] >= cost[u] else None
        other = second[p] if mine == first[p] else first[p]
        up[u] = max(0, v[p] + max(other, up[p]) - cost[u])
    print(*[v[u] + max(first[u], up[u]) for u in range(n)])


main()
