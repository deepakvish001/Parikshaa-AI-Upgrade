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
        seen = {}
        for u, w in near[v]:
            if depth[u] > depth[v]:
                continue
            if total[u] in seen:
                a, b = seen[total[u]], u
                if depth[a] < depth[b]:
                    a, b = b, a
                circle = [v]
                while a != b:
                    circle.append(a)
                    a = parent[a]
                circle.append(b)
                return circle
            seen[total[u]] = u
    return []


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m, k = data[:3]
    edges = list(zip(data[3::3], data[4::3], data[5::3]))
    circle = circle_with_leader(n, k, edges)
    print(len(circle))
    print(*circle)


main()
