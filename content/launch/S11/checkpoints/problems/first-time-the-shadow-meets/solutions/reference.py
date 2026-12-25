import sys


def first_meetings(n, corridors, stories):
    # corridors: list of (u, v). stories: list of (s1, a, b, s2, c, d). Return a list.
    near = [[] for _ in range(n + 1)]
    for u, v in corridors:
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
    head = [1] * (n + 1)
    for x in order[1:]:
        head[x] = head[parent[x]] if heavy[parent[x]] == x else x

    def lca(u, v):
        while head[u] != head[v]:
            if depth[head[u]] < depth[head[v]]:
                u, v = v, u
            u = parent[head[u]]
        return u if depth[u] < depth[v] else v

    def dist(u, v):
        return depth[u] + depth[v] - 2 * depth[lca(u, v)]

    found = []
    for s1, a, b, s2, c, d in stories:
        first, second = dist(a, b), dist(c, d)
        common = []
        for x in (lca(a, c), lca(a, d), lca(b, c), lca(b, d)):
            if dist(a, x) + dist(x, b) == first and dist(c, x) + dist(x, d) == second:
                common.append(x)
        answer = -1
        if common:
            length, x, y = max((dist(x, y), x, y) for x in common for y in common)
            if dist(a, x) > dist(a, y):
                x, y = y, x
            thief = s1 + dist(a, x)
            if dist(c, x) <= dist(c, y):
                if thief == s2 + dist(c, x):
                    answer = 2 * thief
            else:
                guard = s2 + dist(c, y)
                if abs(thief - guard) <= length:
                    answer = thief + guard + length
        found.append(answer)  # viz: tell
    return found


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    split = 2 + 2 * (n - 1)
    corridors = [(data[i], data[i + 1]) for i in range(2, split, 2)]
    stories = [tuple(data[split + 6 * i:split + 6 * i + 6]) for i in range(q)]
    print("\n".join(map(str, first_meetings(n, corridors, stories))))


main()
