import sys


def circle_with_leader(n, k, edges):
    # edges: (u, v, w). Return the kids of the circle in order, the leader first.
    near = [[] for _ in range(n + 1)]
    for u, v, w in edges:
        near[u].append((v, w))
        near[v].append((u, w))
    depth = [-1] * (n + 1)
    parent = [0] * (n + 1)
    total = [0] * (n + 1)
    pos = [0] * (n + 1)
    for root in range(1, n + 1):
        if depth[root] >= 0:
            continue
        depth[root] = 0
        path = [root]
        while path:
            v = path[-1]
            if pos[v] < len(near[v]):
                u, w = near[v][pos[v]]
                pos[v] += 1
                if depth[u] < 0:
                    depth[u] = depth[v] + 1
                    parent[u] = v
                    total[u] = (total[v] + w) % k  # viz: walk
                    path.append(u)
            else:
                path.pop()
    for v in range(1, n + 1):
        above = sorted((u for u, w in near[v] if depth[u] < depth[v]), key=lambda u: -depth[u])
        for i, first in enumerate(above):
            for b in above[i + 1:]:
                a, circle, added = first, [v], 0
                while a != b:
                    circle.append(a)
                    added += total[a] - total[parent[a]]
                    a = parent[a]
                if added % k == 0:
                    return circle + [b]
    return []


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m, k = data[:3]
    edges = list(zip(data[3::3], data[4::3], data[5::3]))
    circle = circle_with_leader(n, k, edges)
    print(len(circle))
    print(*circle)


main()
