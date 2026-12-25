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


def silt_baskets(n, parent, queries):
    # parent[i] for i = 2..n. Each query is (1, u, v, s), (2, u, v, 0) or (3, u, 0, 0).
    size, heavy, depth, top, pos = decompose(n, parent)
    deep = [0] * (n + 1)
    for v in range(1, n + 1):
        deep[pos[v]] = depth[v]
    for p in range(1, n + 1):
        deep[p] += deep[p - 1]
    b1, b2, b3, b4 = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)

    def add(low, high, c, k):
        i = low
        first, second = c * low, k * deep[low - 1]
        while i <= n:
            b1[i] += c
            b2[i] += first
            b3[i] += k
            b4[i] += second
            i += i & -i
        i = high + 1
        first, second = c * (high + 1), k * deep[high]
        while i <= n:
            b1[i] -= c
            b2[i] -= first
            b3[i] -= k
            b4[i] -= second
            i += i & -i

    def total(p):
        a = b = c = d = 0
        i = p
        while i:
            a += b1[i]
            b += b2[i]
            c += b3[i]
            d += b4[i]
            i &= i - 1
        return a * (p + 1) - b + c * deep[p] - d

    answers = []
    for kind, u, v, s in queries:
        if kind == 3:
            answers.append(total(pos[u] + size[u] - 1) - total(pos[u] - 1))  # viz: sub
            continue
        x, y = u, v
        rising, falling = [], []
        while top[x] != top[y]:
            if depth[top[x]] >= depth[top[y]]:
                rising.append((pos[top[x]], pos[x]))
                x = parent[top[x]]
            else:
                falling.append((pos[top[y]], pos[y]))
                y = parent[top[y]]
        if depth[x] >= depth[y]:
            rising.append((pos[y], pos[x]))
            meeting = y
        else:
            falling.append((pos[x] + 1, pos[y]))
            rising.append((pos[x], pos[x]))
            meeting = x
        if kind == 1:
            for low, high in rising:
                add(low, high, s + depth[u], -1)
            gate = [0] * (n + 1)
            for g in range(1, n + 1):
                gate[pos[g]] = g
            for low, high in falling:
                head = depth[top[gate[low]]]
                add(low, high, s + depth[u] - depth[meeting] - head + 1, 1)
        else:
            answers.append(sum(total(high) - total(low - 1) for low, high in rising + falling))  # viz: ask
    return answers


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, q = next(data), next(data)
    parent = [0, 0] + [next(data) for _ in range(n - 1)]
    queries = []
    for _ in range(q):
        kind = next(data)
        u = next(data)
        v = next(data) if kind < 3 else 0
        queries.append((kind, u, v, next(data) if kind == 1 else 0))
    for answer in silt_baskets(n, parent, queries):
        print(answer)


main()
