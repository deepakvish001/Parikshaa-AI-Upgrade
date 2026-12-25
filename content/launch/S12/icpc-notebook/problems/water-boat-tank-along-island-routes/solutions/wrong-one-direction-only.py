import sys


def join(f, g, C):
    a, lo, hi = f
    b, low, high = g
    lo += b
    hi += b
    lo = low if lo < low else high if lo > high else lo
    hi = low if hi < low else high if hi > high else hi
    return (a + b, lo, hi)


def tank_levels(n, C, d, routes, ops):
    # d[0] is island 1. An operation is (1, u, v, w) or (2, i, x).
    near = [[] for _ in range(n + 1)]
    for u, v in routes:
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
    heavy = [0] * (n + 1)
    weight = [1] * (n + 1)
    for x in reversed(order[1:]):
        p = parent[x]
        weight[p] += weight[x]
        if not heavy[p] or weight[x] > weight[heavy[p]]:
            heavy[p] = x
    head = [0] * (n + 1)
    place = [0] * (n + 1)
    now = 0
    for x in order:
        if head[x]:
            continue
        y = x
        while y:
            head[y] = x
            place[y] = now
            now += 1
            y = heavy[y]
    size = 1
    while size < n:
        size *= 2
    same = (0, 0, C)
    up = [same] * (2 * size)
    down = [same] * (2 * size)

    def change(i, x):
        k = size + place[i]
        up[k] = down[k] = (x, 0, C)
        k //= 2
        while k:
            down[k] = join(down[2 * k], down[2 * k + 1], C)
            up[k] = join(up[2 * k + 1], up[2 * k], C)
            k //= 2

    def pieces(left, right):
        first, last = [], []
        left += size
        right += size + 1
        while left < right:
            if left & 1:
                first.append(left)
                left += 1
            if right & 1:
                right -= 1
                last.append(right)
            left //= 2
            right //= 2
        return first + last[::-1]

    for i in range(1, n + 1):
        change(i, d[i - 1])
    answers = []
    for op in ops:
        if op[0] == 2:
            change(op[1], op[2])
            continue
        _, u, v, w = op
        rise, fall = [], []
        while head[u] != head[v]:
            if depth[head[u]] >= depth[head[v]]:
                rise.append((place[head[u]], place[u]))
                u = parent[head[u]]
            else:
                fall.append((place[head[v]], place[v]))
                v = parent[head[v]]
        if depth[u] >= depth[v]:
            rise.append((place[v], place[u]))
        else:
            fall.append((place[u], place[v]))
        for left, right in rise:
            for k in reversed(pieces(left, right)):
                a, lo, hi = down[k]
                w = min(hi, max(lo, w + a))  # viz: rise
        for left, right in reversed(fall):
            for k in pieces(left, right):
                a, lo, hi = down[k]
                w = min(hi, max(lo, w + a))  # viz: fall
        answers.append(w)
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, C = data[:3]
    d = data[3:3 + n]
    at = 3 + n
    routes = []
    for _ in range(n - 1):
        routes.append((data[at], data[at + 1]))
        at += 2
    ops = []
    for _ in range(q):
        length = 4 if data[at] == 1 else 3
        ops.append(tuple(data[at:at + length]))
        at += length
    for value in tank_levels(n, C, d, routes, ops):
        print(value)


main()
