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


def sluice_outflow(n, parent, spring, cap, queries):
    # parent[v] for v = 2..n, spring[v] and cap[v] for v = 1..n. Each query is (1, v, x), (2, v, x) or (3, v, 0).
    size, heavy, depth, top, pos = decompose(n, parent)
    base = 1
    while base <= n:
        base *= 2
    far = 10**18
    plus = [0] * (2 * base)
    roof = [far] * (2 * base)
    light = [0] * (n + 1)
    bottom = [0] * (n + 1)
    for v in range(1, n + 1):
        bottom[top[v]] = v
    arriving = [0] * (n + 1)
    value = [0] * (n + 1)
    for v in range(n, 0, -1):
        out = min(cap[v], spring[v] + arriving[v])
        arriving[parent[v]] += out
        if top[v] == v:
            value[v] = out
            light[parent[v]] += out
        plus[base + pos[v]] = spring[v]
        roof[base + pos[v]] = cap[v]
    for v in range(1, n + 1):
        plus[base + pos[v]] += light[v]

    def pull(i):
        a, b = 2 * i, 2 * i + 1
        plus[i] = plus[a] + plus[b]
        lower = roof[b] + plus[a]
        roof[i] = roof[a] if roof[a] < lower else lower

    for i in range(base - 1, 0, -1):
        pull(i)

    def outflow(v):
        left = pos[v] + base
        right = pos[bottom[top[v]]] + base + 1
        early, late = [], []
        while left < right:
            if left & 1:
                early.append(left)
                left += 1
            if right & 1:
                right -= 1
                late.append(right)
            left >>= 1
            right >>= 1
        y = 0
        for i in late + early[::-1]:
            y += plus[i]
            if y > roof[i]:
                y = roof[i]
        return y

    answers = []
    for kind, v, x in queries:
        if kind == 3:
            answers.append(outflow(top[v]))  # viz: ask
            continue
        if kind == 1:
            spring[v] = x
        else:
            cap[v] = x
        while v:
            i = base + pos[v]
            plus[i] = spring[v] + light[v]
            roof[i] = cap[v]
            i >>= 1
            while i:
                pull(i)
                i >>= 1
            head = top[v]
            now = outflow(head)
            change = now - value[head]
            value[head] = now
            v = parent[head]
            if change == 0:
                break
            light[v] += change
    return answers


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, q = next(data), next(data)
    parent = [0, 0] + [next(data) for _ in range(n - 1)]
    spring = [0] + [next(data) for _ in range(n)]
    cap = [0] + [next(data) for _ in range(n)]
    queries = []
    for _ in range(q):
        kind = next(data)
        v = next(data)
        queries.append((kind, v, next(data) if kind < 3 else 0))
    for answer in sluice_outflow(n, parent, spring, cap, queries):
        print(answer)


main()
