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


def through_gates(n, parent, gates, queries):
    # gates[i] = (add, low, high) for i = 1..n. Each query is (1, u, add, low, high) or (2, u, v, x).
    size, heavy, depth, top, pos = decompose(n, parent)
    base = 1
    while base <= n:
        base *= 2
    far = 10**18
    ahead = [(0, -far, far)] * (2 * base)
    back = [(0, -far, far)] * (2 * base)
    for v in range(1, n + 1):
        ahead[base + pos[v]] = back[base + pos[v]] = gates[v]

    def join(first, then):
        add, low, high = first
        more, floor, roof = then
        low += more
        high += more
        low = floor if low < floor else roof if low > roof else low
        high = floor if high < floor else roof if high > roof else high
        return add + more, low, high

    for i in range(base - 1, 0, -1):
        ahead[i] = join(ahead[2 * i], ahead[2 * i + 1])
        back[i] = join(back[2 * i + 1], back[2 * i])

    def cover(left, right):
        early, late = [], []
        left += base
        right += base + 1
        while left < right:
            if left & 1:
                early.append(left)
                left += 1
            if right & 1:
                right -= 1
                late.append(right)
            left >>= 1
            right >>= 1
        late.reverse()
        return early + late

    answers = []
    for query in queries:
        if query[0] == 1:
            i = base + pos[query[1]]
            ahead[i] = back[i] = tuple(query[2:])
            i >>= 1
            while i:
                ahead[i] = join(ahead[2 * i], ahead[2 * i + 1])
                back[i] = join(back[2 * i + 1], back[2 * i])
                i >>= 1
            continue
        _, u, v, x = query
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
        falling.reverse()
        for low, high in rising:
            for i in reversed(cover(low, high)):
                add, floor, roof = back[i]
                x += add
                x = floor if x < floor else roof if x > roof else x
        for low, high in falling:
            for i in cover(low, high):
                add, floor, roof = ahead[i]
                x += add
                x = floor if x < floor else roof if x > roof else x
        answers.append(x)  # viz: ask
    return answers


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, q = next(data), next(data)
    parent = [0, 0] + [next(data) for _ in range(n - 1)]
    gates = [None] + [(next(data), next(data), next(data)) for _ in range(n)]
    queries = []
    for _ in range(q):
        kind = next(data)
        queries.append([kind] + [next(data) for _ in range(4 if kind == 1 else 3)])
    for answer in through_gates(n, parent, gates, queries):
        print(answer)


main()
