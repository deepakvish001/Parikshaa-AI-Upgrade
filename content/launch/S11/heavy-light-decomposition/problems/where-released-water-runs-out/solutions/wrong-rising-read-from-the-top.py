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


def water_runs_out(n, parent, need, queries):
    # parent[i] for i = 2..n, need[i] for i = 1..n. Each query is (1, u, v, w) or (2, u, x, 0).
    size, heavy, depth, top, pos = decompose(n, parent)
    node = [0] * (n + 1)
    for v in range(1, n + 1):
        node[pos[v]] = v
    one = [0] * (n + 2)
    two = [0] * (n + 2)

    def put(tree, i, value):
        while i <= n:
            tree[i] += value
            i += i & -i

    def add(low, high, x):
        put(one, low, x)
        put(one, high + 1, -x)
        put(two, low, x * (low - 1))
        put(two, high + 1, -x * high)

    def total(p):
        a = b = 0
        i = p
        while i:
            a += one[i]
            b += two[i]
            i &= i - 1
        return a * p - b

    def fits(limit):
        # the largest p whose total is at most limit
        p = a = b = 0
        step = 1 << (n.bit_length() - 1)
        while step:
            nxt = p + step
            if nxt <= n and (a + one[nxt]) * nxt - (b + two[nxt]) <= limit:
                p = nxt
                a += one[nxt]
                b += two[nxt]
            step >>= 1
        return p

    for v in range(1, n + 1):
        add(pos[v], pos[v], need[v])
    answers = []
    for kind, u, v, w in queries:
        if kind == 2:
            add(pos[u], pos[u] + size[u] - 1, v)
            continue
        rising, falling = [], []
        while top[u] != top[v]:
            if depth[top[u]] >= depth[top[v]]:
                rising.append((pos[top[u]], pos[u]))
                u = parent[top[u]]
            else:
                falling.append((pos[top[v]], pos[v]))
                v = parent[top[v]]
        if depth[u] >= depth[v]:
            rising.append((pos[v], pos[u]))
        else:
            falling.append((pos[u], pos[v]))
        answer = 0
        for low, high in rising:
            upto = total(high)
            used = upto - total(low - 1)
            if used > w:
                answer = node[fits(total(low - 1) + w) + 1]
                break
            w -= used
        if not answer:
            for low, high in reversed(falling):
                before = total(low - 1)
                used = total(high) - before
                if used > w:
                    answer = node[fits(before + w) + 1]
                    break
                w -= used
        answers.append(answer)  # viz: ask
    return answers


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, q = next(data), next(data)
    parent = [0, 0] + [next(data) for _ in range(n - 1)]
    need = [0] + [next(data) for _ in range(n)]
    queries = []
    for _ in range(q):
        kind = next(data)
        queries.append((kind, next(data), next(data), next(data) if kind == 1 else 0))
    for answer in water_runs_out(n, parent, need, queries):
        print(answer)


main()
