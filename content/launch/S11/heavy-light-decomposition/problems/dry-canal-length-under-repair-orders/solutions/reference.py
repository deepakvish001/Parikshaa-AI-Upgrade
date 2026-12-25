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


def closed_length(n, parent, length, events):
    # parent[i] and length[i] for i = 2..n. Each event is (1, a, b) or (2, t, 0).
    size, heavy, depth, top, pos = decompose(n, parent)
    base = 1
    while base <= n:
        base *= 2
    full = [0] * (2 * base)
    for v in range(2, n + 1):
        full[base + pos[v]] = length[v]
    for i in range(base - 1, 0, -1):
        full[i] = full[2 * i] + full[2 * i + 1]
    cover = [0] * (2 * base)
    value = [0] * (2 * base)

    def settle(i):
        if cover[i] > 0:
            value[i] = full[i]
        elif i < base:
            value[i] = value[2 * i] + value[2 * i + 1]
        else:
            value[i] = 0

    def change(low, high, delta):
        if low > high:
            return
        left, right = low + base, high + base + 1
        while left < right:
            if left & 1:
                cover[left] += delta
                settle(left)
                left += 1
            if right & 1:
                right -= 1
                cover[right] += delta
                settle(right)
            left >>= 1
            right >>= 1
        for i in (low + base, high + base):
            i >>= 1
            while i:
                settle(i)
                i >>= 1

    orders = []
    answers = []
    for kind, x, y in events:
        if kind == 1:
            u, v = x, y
            blocks = []
            while top[u] != top[v]:
                if depth[top[u]] < depth[top[v]]:
                    u, v = v, u
                blocks.append((pos[top[u]], pos[u]))
                u = parent[top[u]]
            if depth[u] > depth[v]:
                u, v = v, u
            blocks.append((pos[u] + 1, pos[v]))
            orders.append(blocks)
            delta = 1
        else:
            blocks = orders[x - 1]
            delta = -1
        for low, high in blocks:
            change(low, high, delta)
        answers.append(value[1])  # viz: event
    return answers


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, q = next(data), next(data)
    parent = [0, 0] + [next(data) for _ in range(n - 1)]
    length = [0, 0] + [next(data) for _ in range(n - 1)]
    events = []
    for _ in range(q):
        kind = next(data)
        events.append((kind, next(data), next(data) if kind == 1 else 0))
    for answer in closed_length(n, parent, length, events):
        print(answer)


main()
