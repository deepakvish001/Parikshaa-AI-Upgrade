import sys


def mail_partners(n, r, edges):
    # r[i] is the range of office i + 1; edges holds (u, v, w). Return n counts.
    reach = [0] + r
    road = [[] for _ in range(n + 1)]
    for u, v, w in edges:
        road[u].append((v, w))
        road[v].append((u, w))
    removed = [False] * (n + 1)
    parent = [0] * (n + 1)
    size = [0] * (n + 1)
    partners = [0] * (n + 1)

    def count(group, sign):
        points = []
        asks = []
        for u, d in group:
            if reach[u] >= d:
                points.append((d, reach[u] - d))
                asks.append((reach[u] - d, d, u))
        points.sort()
        asks.sort()
        slack = []
        i = 0
        for limit, d, u in asks:
            while i < len(points) and points[i][0] <= limit:
                insort(slack, points[i][1])
                i += 1
            partners[u] += sign * (len(slack) - bisect_left(slack, d))

    roots = [1]
    while roots:
        root = roots.pop()
        parent[root] = 0
        order = [root]
        for u in order:
            for v, _ in road[u]:
                if v != parent[u] and not removed[v]:
                    parent[v] = u
                    order.append(v)
        for u in order:
            size[u] = 1
        centre = root
        for u in reversed(order):
            if 2 * size[u] >= len(order):
                centre = u
                break
            size[parent[u]] += size[u]
        whole = [(centre, 0)]
        count([(centre, 0)], -1)
        for first, length in road[centre]:
            if removed[first]:
                continue
            branch = [(first, length)]
            parent[first] = centre
            for u, d in branch:
                for v, w in road[u]:
                    if v != parent[u] and not removed[v]:
                        parent[v] = u
                        branch.append((v, d + w))
            count(branch, -1)
            whole += branch
        count(whole, 1)
        removed[centre] = True  # viz: centre
        for v, _ in road[centre]:
            if not removed[v]:
                roots.append(v)
    return partners[1:]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    r = data[1:n + 1]
    edges = [(data[i], data[i + 1], data[i + 2]) for i in range(n + 1, len(data), 3)]
    print(*mail_partners(n, r, edges))


from bisect import bisect_left, insort

main()
