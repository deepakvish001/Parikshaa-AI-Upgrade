import sys


def decompose(n, parent):
    size = [0] + [1] * n
    heavy = [0] * (n + 1)
    for v in range(n, 1, -1):
        p = parent[v]
        size[p] += size[v]
        if size[v] > size[heavy[p]]:
            heavy[p] = v
    depth = [0] * (n + 1)
    top = [1] * (n + 1)
    pos = [1] * (n + 1)
    free = [0] * (n + 1)
    free[1] = 2 + size[heavy[1]]
    for v in range(2, n + 1):
        p = parent[v]
        depth[v] = depth[p] + 1
        if heavy[p] == v:
            pos[v] = pos[p] + 1
            top[v] = top[p]
        else:
            pos[v] = free[p]
            free[p] += size[v]
            top[v] = v
        free[v] = pos[v] + 1 + size[heavy[v]]
    return size, heavy, depth, top, pos


def meet(u, v, parent, depth, top):
    while top[u] != top[v]:
        if depth[top[u]] < depth[top[v]]:
            u, v = v, u
        u = parent[top[u]]
    return u if depth[u] < depth[v] else v


def shared_narrowest(n, parent, width, queries):
    # parent[i] and width[i] for i = 2..n. Each query is [1, i, w] or [2, a, b, c, d].
    size, heavy, depth, top, pos = decompose(n, parent)
    far = 10**18
    base = 1
    while base <= n:
        base *= 2
    tree = [far] * (2 * base)
    for v in range(2, n + 1):
        tree[base + pos[v]] = width[v]
    for i in range(base - 1, 0, -1):
        tree[i] = min(tree[2 * i], tree[2 * i + 1])

    def lowest(left, right):
        best = far
        left += base
        right += base + 1
        while left < right:
            if left & 1:
                if tree[left] < best:
                    best = tree[left]
                left += 1
            if right & 1:
                right -= 1
                if tree[right] < best:
                    best = tree[right]
            left >>= 1
            right >>= 1
        return best

    def apart(u, v):
        return depth[u] + depth[v] - 2 * depth[meet(u, v, parent, depth, top)]

    def path_min(u, v):
        best = far
        while top[u] != top[v]:
            if depth[top[u]] < depth[top[v]]:
                u, v = v, u
            best = min(best, lowest(pos[top[u]], pos[u]))
            u = parent[top[u]]
        if depth[u] > depth[v]:
            u, v = v, u
        return min(best, lowest(pos[u] + 1, pos[v]))

    answers = []
    for query in queries:
        if query[0] == 1:
            i = base + pos[query[1]]
            tree[i] = query[2]
            i >>= 1
            while i:
                tree[i] = min(tree[2 * i], tree[2 * i + 1])
                i >>= 1
            continue
        _, a, b, c, d = query
        ends = [meet(x, y, parent, depth, top) for x in (a, b) for y in (c, d)]
        kept = [x for x in ends if apart(a, x) + apart(x, b) == apart(a, b) and apart(c, x) + apart(x, d) == apart(c, d)]
        p = q = 0
        if kept:
            p = max(kept, key=lambda x: depth[x])
            q = max(kept, key=lambda x: apart(p, x))
        answers.append(path_min(p, q) if p != q else -1)  # viz: ask
    return answers


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, q = next(data), next(data)
    parent = [0, 0] + [next(data) for _ in range(n - 1)]
    width = [0, 0] + [next(data) for _ in range(n - 1)]
    queries = []
    for _ in range(q):
        kind = next(data)
        queries.append([kind] + [next(data) for _ in range(2 if kind == 1 else 4)])
    for answer in shared_narrowest(n, parent, width, queries):
        print(answer)


main()
