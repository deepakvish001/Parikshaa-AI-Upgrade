import sys
from math import isqrt

M = 65536


def balanced_years(parent, year, metal, routes):
    # parent[i], year[i], metal[i] belong to room i (parent[0], parent[1] are 0; year[0] is unused).
    n = len(year) - 1
    kids = [[] for _ in range(n + 1)]
    for i in range(2, n + 1):
        kids[parent[i]].append(i)
    first, last = [0] * (n + 1), [0] * (n + 1)
    tour, order, stack = [], [], [1]
    while stack:
        x = stack.pop()
        if x < 0:
            last[-x] = len(tour)
            tour.append(-x)
            continue
        first[x] = len(tour)
        tour.append(x)
        order.append(x)
        stack.append(-x)
        stack.extend(kids[x])
    size = [1] * (n + 1)
    heavy = [0] * (n + 1)
    for x in reversed(order[1:]):
        p = parent[x]
        size[p] += size[x]
        if not heavy[p] or size[x] > size[heavy[p]]:
            heavy[p] = x
    head, depth = [1] * (n + 1), [0] * (n + 1)
    for x in order[1:]:
        p = parent[x]
        depth[x] = depth[p] + 1
        head[x] = head[p] if heavy[p] == x else x

    q = len(routes)
    width = 2 * n // (isqrt(q) + 1) + 1
    asks = []
    for i, (u, v) in enumerate(routes):
        a, b = u, v
        while head[a] != head[b]:
            if depth[head[a]] < depth[head[b]]:
                a, b = b, a
            a = parent[head[a]]
        top = a if depth[a] < depth[b] else b
        if first[u] > first[v]:
            u, v = v, u
        if top == u:
            l, r, extra = first[u], first[v], 0
        else:
            l, r, extra = last[u], first[v], top
        block = l // width
        asks.append((block, -r if block % 2 else r, l, r + 1, extra, i))
    asks.sort()

    step = [0] + [(M if metal[i - 1] == "G" else -M) + 1 for i in range(1, n + 1)]
    state = [0] * (n + 1)
    good = 0

    def toggle(rooms):
        nonlocal good
        now = good
        for x in rooms:
            y = year[x]
            old = state[y]
            d = step[x]
            step[x] = -d
            new = old + d
            state[y] = new
            if 0 < old < M:
                now -= 1
            if 0 < new < M:
                now += 1
        good = now

    answers = [0] * q
    left = right = 0
    for _, _, l, r, extra, i in asks:
        if l < left:
            toggle(tour[l:left])
        else:
            toggle(tour[left:l])
        if r > right:
            toggle(tour[right:r])
        else:
            toggle(tour[r:right])
        left, right = l, r
        if extra:
            toggle((extra,))
        answers[i] = good  # viz: ask
        if extra:
            toggle((extra,))
    return answers


def main():
    data = iter(sys.stdin.read().split())
    n, q = int(next(data)), int(next(data))
    year = [0] + [int(next(data)) for _ in range(n)]
    metal = next(data)
    parent = [0, 0] + [int(next(data)) for _ in range(n - 1)]
    routes = [(int(next(data)), int(next(data))) for _ in range(q)]
    print(*balanced_years(parent, year, metal, routes), sep="\n")


main()
