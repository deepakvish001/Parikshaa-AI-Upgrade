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


def water_near_route(n, parent, water, queries):
    # parent[i] for i = 2..n, water[i] for i = 1..n. Each query is (1, w, x) or (2, u, v).
    size, heavy, depth, top, pos = decompose(n, parent)
    fen = [0] * (n + 1)
    value = [0] * (n + 1)

    def put(i, d):
        while i <= n:
            fen[i] += d
            i += i & -i

    def total(i):
        s = 0
        while i:
            s += fen[i]
            i &= i - 1
        return s

    def change(w, x):
        d = x - value[w]
        value[w] = x
        put(pos[w], d)
        if w > 1 and top[w] == w:
            put(pos[parent[w]], d)

    for v in range(1, n + 1):
        change(v, water[v])
    answers = []
    for kind, u, v in queries:
        if kind == 1:
            change(u, v)
            continue
        answer = 0
        while top[u] != top[v]:
            if depth[top[u]] < depth[top[v]]:
                u, v = v, u
            head = top[u]
            answer += total(pos[u]) - total(pos[head] - 1)
            answer += value[heavy[u]]
            answer -= value[head]
            u = parent[head]
        if depth[u] > depth[v]:
            u, v = v, u
        answer += total(pos[v]) - total(pos[u] - 1)
        answer += value[heavy[v]]
        answer += value[parent[u]]
        answers.append(answer)  # viz: ask
    return answers


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, q = next(data), next(data)
    parent = [0, 0] + [next(data) for _ in range(n - 1)]
    water = [0] + [next(data) for _ in range(n)]
    queries = [(next(data), next(data), next(data)) for _ in range(q)]
    for answer in water_near_route(n, parent, water, queries):
        print(answer)


main()
