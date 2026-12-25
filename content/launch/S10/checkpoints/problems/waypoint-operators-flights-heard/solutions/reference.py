import sys


def heard_flights(n, airways, flights):
    # airways is a list of (u, v), flights a list of (s, t). Return a list of n counts.
    near = [[] for _ in range(n + 1)]
    for u, v in airways:
        near[u].append(v)
        near[v].append(u)
    parent = [0] * (n + 1)
    depth = [0] * (n + 1)
    order = [1]
    for x in order:
        for y in near[x]:
            if y != parent[x]:
                parent[y] = x
                depth[y] = depth[x] + 1
                order.append(y)
    size = [1] * (n + 1)
    heavy = [0] * (n + 1)
    for x in reversed(order[1:]):
        p = parent[x]
        size[p] += size[x]
        if heavy[p] == 0 or size[x] > size[heavy[p]]:
            heavy[p] = x
    top = [1] * (n + 1)
    for x in order[1:]:
        p = parent[x]
        top[x] = top[p] if heavy[p] == x else x
    points = [0] * (n + 1)
    lines = [0] * (n + 1)
    for s, t in flights:
        a, b = s, t
        while top[a] != top[b]:
            if depth[top[a]] < depth[top[b]]:
                b = parent[top[b]]
            else:
                a = parent[top[a]]
        meet = a if depth[a] < depth[b] else b
        points[s] += 1
        points[t] += 1
        points[meet] -= 1
        points[parent[meet]] -= 1
        lines[s] += 1
        lines[t] += 1
        lines[meet] -= 2
    for x in reversed(order[1:]):
        points[parent[x]] += points[x]
        lines[parent[x]] += lines[x]
    heard = points[:]
    for child in order[1:]:
        p = parent[child]
        heard[p] += points[child] - lines[child]
        heard[child] += points[p] - lines[child]  # viz: airway
    return heard[1:]


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    values = [int(x) for x in data[2:]]
    pairs = list(zip(values[0::2], values[1::2]))
    print(*heard_flights(n, pairs[:n - 1], pairs[n - 1:]))


main()
