import sys


def first_meetings(n, edges, queries):
    # edges is a list of (x, y); queries a list of (a, b, t, c, d, u). Return (w, x, y) or None for each.
    near = [[] for _ in range(n + 1)]
    for x, y in edges:
        near[x].append(y)
        near[y].append(x)
    depth = [0] * (n + 1)
    parent = [1] * (n + 1)
    order = [1]
    for v in order:
        for w in near[v]:
            if w != parent[v]:
                parent[w] = v
                depth[w] = depth[v] + 1
                order.append(w)
    up = [parent]
    for _ in range(max(depth).bit_length() - 1):
        last = up[-1]
        up.append([last[last[v]] for v in range(n + 1)])

    def rise(v, k):
        level = 0
        while k:
            if k & 1:
                v = up[level][v]
            k >>= 1
            level += 1
        return v

    def lca(x, y):
        if depth[x] < depth[y]:
            x, y = y, x
        x = rise(x, depth[x] - depth[y])
        if x == y:
            return x
        for row in reversed(up):
            if row[x] != row[y]:
                x, y = row[x], row[y]
        return parent[x]

    def dist(x, y):
        return depth[x] + depth[y] - 2 * depth[lca(x, y)]

    def step(x, y, k):
        top = lca(x, y)
        if k <= depth[x] - depth[top]:
            return rise(x, k)
        return rise(y, depth[x] + depth[y] - 2 * depth[top] - k)

    answers = []
    for a, b, t, c, d, u in queries:
        ab = lca(a, b)
        p = max(ab, lca(a, c), lca(b, c), key=depth.__getitem__)
        q = max(ab, lca(a, d), lca(b, d), key=depth.__getitem__)
        if p == q and dist(c, p) + dist(p, d) != dist(c, d):
            answers.append(None)
            continue
        if dist(a, p) > dist(a, q):
            p, q = q, p
        length = dist(p, q)
        first = t + dist(a, p)
        second = u + dist(c, p)  # viz: enter
        if dist(c, p) <= dist(c, q):
            answers.append((2 * first, p, p) if first == second else None)  # viz: same
            continue
        off = second - first
        if off < 0 or off > 2 * length:
            answers.append(None)
            continue
        if off % 2:
            answers.append(None)
            continue
        x = step(p, q, off // 2)
        y = step(p, q, (off + 1) // 2)
        answers.append((first + second, min(x, y), max(x, y)))  # viz: cross
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[:2]
    edges = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n - 1)]
    base = 2 * n
    queries = [data[base + 6 * i:base + 6 * i + 6] for i in range(q)]
    for answer in first_meetings(n, edges, queries):
        if answer is None:
            print(-1)
        else:
            print(*answer)


main()
