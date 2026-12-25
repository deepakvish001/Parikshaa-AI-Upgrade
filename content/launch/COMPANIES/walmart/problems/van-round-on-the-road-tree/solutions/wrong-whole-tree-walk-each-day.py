import sys


def delivery_routes(n, parent, length, days):
    # parent[i], length[i] describe the road of village i (i >= 2). days = [(s, stops)].
    size = [1] * (n + 1)
    heavy = [0] * (n + 1)
    for v in range(n, 1, -1):
        p = parent[v]
        size[p] += size[v]
        if heavy[p] == 0 or size[v] > size[heavy[p]]:
            heavy[p] = v
    depth = [0] * (n + 1)
    head = [1] * (n + 1)
    order = [0] * (n + 1)
    free = [1] * (n + 1)
    for v in range(2, n + 1):
        p = parent[v]
        depth[v] = depth[p] + length[v]
        head[v] = head[p] if heavy[p] == v else v
        order[v] = free[p]
        free[p] += size[v]
        free[v] = order[v] + 1

    def apart(a, b):
        total = depth[a] + depth[b]
        while head[a] != head[b]:
            if order[head[a]] > order[head[b]]:
                a = parent[head[a]]
            else:
                b = parent[head[b]]
        return total - 2 * min(depth[a], depth[b])

    results = []
    adj = [[] for _ in range(n + 1)]
    for v in range(2, n + 1):
        adj[v].append((parent[v], length[v]))
        adj[parent[v]].append((v, length[v]))
    for s, stops in days:
        wanted = set(stops)
        stack, seen = [(s, 0, 0, 0)], []
        while stack:
            v, p, w, d = stack.pop()
            seen.append((v, p, w, d))
            for to, x in adj[v]:
                if to != p:
                    stack.append((to, v, x, d + x))
        need = [v in wanted for v in range(n + 1)]
        total, far = 0, 0
        for v, p, w, d in reversed(seen):
            if need[v]:
                far = max(far, d) if v in wanted else far
                if p:
                    total += 2 * w
                    need[p] = True
        results.append(total - far)
    return results
    for s, stops in days:
        points = sorted(stops + [s], key=order.__getitem__)
        round_trip = 0
        for i in range(len(points)):
            round_trip += apart(points[i - 1], points[i])  # viz: leg
        farthest = max(apart(s, x) for x in stops)
        results.append(round_trip - farthest)  # viz: day
    return results


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    parent = [0, 0] + data[2:n + 1]
    length = [0, 0] + data[n + 1:2 * n]
    at = 2 * n
    days = []
    for _ in range(q):
        s, k = data[at], data[at + 1]
        days.append((s, data[at + 2:at + 2 + k]))
        at += 2 + k
    print(*delivery_routes(n, parent, length, days), sep="\n")


main()
