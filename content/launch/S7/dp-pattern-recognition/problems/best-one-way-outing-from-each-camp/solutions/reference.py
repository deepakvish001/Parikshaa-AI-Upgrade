import sys


def best_outings(v, edges):
    # edges holds (a, b, w) with camps numbered from 0. Return a list of n scores.
    n = len(v)
    near = [[] for _ in range(n)]
    for a, b, w in edges:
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
        gain = v[u] + first[u] - cost[u]  # viz: down
        if gain > first[p]:
            second[p] = first[p]
            first[p] = gain
        elif gain > second[p]:
            second[p] = gain
    up = [0] * n
    for u in order[1:]:
        p = parent[u]
        mine = v[u] + first[u] - cost[u]
        other = second[p] if mine == first[p] else first[p]
        up[u] = max(0, v[p] + max(other, up[p]) - cost[u])  # viz: up
    return [v[u] + max(first[u], up[u]) for u in range(n)]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    v = data[1:n + 1]
    rest = data[n + 1:]
    edges = [(rest[i] - 1, rest[i + 1] - 1, rest[i + 2]) for i in range(0, 3 * (n - 1), 3)]
    print(*best_outings(v, edges))


main()
